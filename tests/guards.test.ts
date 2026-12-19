// @vitest-environment node
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { expect, test } from "vitest";

const root = process.cwd();
const hook = (name: string, input: unknown, cwd = root) =>
  spawnSync(process.execPath, [resolve(root, `.claude/hooks/${name}.mjs`)], {
    cwd,
    input: typeof input === "string" ? input : JSON.stringify(input),
    encoding: "utf8",
  });
const fileEvent = (file: string) => ({ tool_input: { file_path: file } });

test.each([
  [
    "guard-config-files",
    "src/components/ui/button.tsx",
    "src/components/button.stories.tsx",
  ],
  ["guard-barrel-files", "src/components/index.ts", "src/utils/index.ts"],
  [
    "guard-barrel-files",
    "src/features/booking/index.ts",
    "src/actions/index.ts",
  ],
  ["guard-secrets", ".env.local", ".env.example"],
])(
  "%s denies protected paths and allows documented exceptions",
  (name, denied, allowed) => {
    const blocked = hook(name, fileEvent(denied));
    expect(blocked.status).toBe(0);
    expect(
      JSON.parse(blocked.stdout).hookSpecificOutput.permissionDecision,
    ).toBe("deny");
    const permitted = hook(name, fileEvent(allowed));
    expect(permitted.status).toBe(0);
    expect(permitted.stdout).toBe("");
  },
);

test.each([
  "git push origin main",
  "git reset --hard",
  "git clean -fd",
  "git branch -D feature",
  "git -C /tmp push origin main",
])("blocks dangerous command %s without executing it", (command) => {
  const result = hook("block-dangerous-git", { tool_input: { command } });
  expect(result.status).toBe(2);
  expect(result.stderr).toContain("BLOCKED");
});

test("allows read-only git commands", () => {
  const result = hook("block-dangerous-git", {
    tool_input: { command: "git status --short" },
  });
  expect(result.status).toBe(0);
  expect(result.stderr).toBe("");
});

test.each([
  "guard-config-files",
  "guard-barrel-files",
  "guard-secrets",
  "block-dangerous-git",
])("%s reports malformed input instead of silently allowing it", (name) => {
  const result = hook(name, "{invalid");
  expect(result.status).toBe(2);
  expect(result.stderr).toContain("BLOCKED");
});

test("naming warning covers Astro components but accepts dynamic routes", () => {
  expect(
    hook("warn-naming-convention", fileEvent("src/components/HeroCard.astro"))
      .stdout,
  ).toContain("Naming convention warning");
  for (const file of [
    "src/components/hero-card.astro",
    "src/pages/[slug].astro",
    "src/pages/[...path].astro",
    "src/pages/[slug]/edit.astro",
  ]) {
    expect(hook("warn-naming-convention", fileEvent(file)).stdout).toBe("");
  }
});

test("formatter actually formats an edited file and reports missing tools", () => {
  const cwd = mkdtempSync(join(tmpdir(), "astro-hook-"));
  // Parent owns cleanup of scratch directories after verification.
  process.stdout.write(`Hook scratch: ${cwd}\n`);
  const file = join(cwd, "example.ts");
  writeFileSync(file, "const value={answer:42}\n");
  const missing = hook("format-and-lint", fileEvent(file), cwd);
  expect(missing.status).toBe(0);
  expect(missing.stderr).toContain("prettier");
  symlinkSync(join(root, "node_modules"), join(cwd, "node_modules"), "dir");
  writeFileSync(
    join(cwd, "eslint.config.mjs"),
    "export default [{ rules: {} }];\n",
  );
  writeFileSync(join(cwd, "example.js"), "const value={answer:42}\n");
  const result = hook(
    "format-and-lint",
    fileEvent(join(cwd, "example.js")),
    cwd,
  );
  expect(result.status).toBe(0);
  expect(readFileSync(join(cwd, "example.js"), "utf8")).toBe(
    "const value = { answer: 42 };\n",
  );
});

test("formatter reports unfixable lint failures and lints Astro files", () => {
  const cwd = mkdtempSync(join(tmpdir(), "astro-hook-"));
  process.stdout.write(`Hook scratch: ${cwd}\n`);
  symlinkSync(join(root, "node_modules"), join(cwd, "node_modules"), "dir");
  writeFileSync(
    join(cwd, ".prettierrc.json"),
    JSON.stringify({
      plugins: ["prettier-plugin-astro"],
      overrides: [{ files: "*.astro", options: { parser: "astro" } }],
    }),
  );
  writeFileSync(
    join(cwd, "eslint.config.mjs"),
    'import astro from "eslint-plugin-astro"; export default [...astro.configs.recommended, { files: ["**/*.astro"], rules: { "no-debugger": "error" } }];\n',
  );
  const file = join(cwd, "example.astro");
  writeFileSync(file, "---\ndebugger;\n---\n<p>Example</p>\n");
  const result = hook("format-and-lint", fileEvent(file), cwd);
  expect(result.status).toBe(0);
  expect(result.stderr).toContain("eslint");
  expect(result.stderr).toContain("no-debugger");
});
