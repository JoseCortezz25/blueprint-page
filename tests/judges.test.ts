// @vitest-environment node
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";

const script = (name: string, args: string[]) =>
  spawnSync(process.execPath, [`scripts/${name}.mjs`, ...args], {
    encoding: "utf8",
  });
const body =
  "## Linked Issue\nCloses #123\n## PR Type\nfix\n## Summary\nRestore checks.\n## Changes\nAdd judges.\n## Test Plan\npnpm check\n";

test("PR judge accepts valid local input and rejects missing sections, bad branch and attribution", () => {
  const dir = mkdtempSync(join(tmpdir(), "astro-judge-"));
  process.stdout.write(`Judge scratch: ${dir}\n`);
  const message = join(dir, "commit.txt");
  const description = join(dir, "body.md");
  writeFileSync(message, "fix(harness): restore checks\n");
  writeFileSync(description, body);
  const args = [
    "--branch",
    "fix/harness",
    "--commit-file",
    message,
    "--body",
    description,
  ];
  const valid = script("verify-pr-conventions", args);
  expect(valid.status).toBe(0);
  expect(valid.stdout).toContain("PR conventions: OK");
  writeFileSync(
    message,
    "invalid header\n\nCo-Authored-By: Example <example@example.invalid>\n",
  );
  writeFileSync(description, "## Summary\nOnly a summary.\n");
  const invalid = script("verify-pr-conventions", [
    "--branch",
    "random",
    ...args.slice(2),
  ]);
  expect(invalid.status).toBe(1);
  expect(invalid.stderr).toContain("branch");
  expect(invalid.stderr).toContain("Conventional Commit");
  expect(invalid.stderr).toContain("Co-Authored-By");
  expect(invalid.stderr).toContain("Test Plan");
});

test("commit judge rejects overlong headers and branch judge rejects invalid names", () => {
  const dir = mkdtempSync(join(tmpdir(), "astro-judge-"));
  process.stdout.write(`Judge scratch: ${dir}\n`);
  const message = join(dir, "commit.txt");
  writeFileSync(message, `fix: ${"a".repeat(100)}\n`);
  const invalid = script("verify-conventions", ["--message", message]);
  expect(invalid.status).toBe(1);
  expect(invalid.stderr).toContain("100");
  expect(
    script("verify-conventions", ["--branch", "chore/astro-upgrade"]).status,
  ).toBe(0);
  expect(script("verify-conventions", ["--branch", "bad branch"]).status).toBe(
    1,
  );
});

test("PR judge accepts offline GitHub event data without a token or network request", () => {
  const dir = mkdtempSync(join(tmpdir(), "astro-judge-"));
  process.stdout.write(`Judge scratch: ${dir}\n`);
  const event = join(dir, "event.json");
  const message = join(dir, "commit.txt");
  writeFileSync(
    event,
    JSON.stringify({ pull_request: { head: { ref: "fix/harness" }, body } }),
  );
  writeFileSync(message, "fix: restore checks\n");
  expect(
    script("verify-pr-conventions", [
      "--event",
      event,
      "--commit-file",
      message,
    ]).status,
  ).toBe(0);
  expect(
    script("verify-pr-conventions", ["--event", "/nonexistent"]).status,
  ).toBe(1);
});

test("local and CI delivery paths invoke the same required checks", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  expect(pkg.scripts["format:check"]).toContain("prettier --check");
  expect(pkg.scripts.check).toBe(
    "pnpm format:check && pnpm lint && pnpm typecheck && pnpm test",
  );
  expect(readFileSync(".husky/pre-push", "utf8")).toContain("pnpm check");
  const ci = readFileSync(".github/workflows/pr-judge.yml", "utf8");
  expect(ci).toContain("types: [opened, synchronize, reopened, edited]");
  expect(ci).toContain("contents: read");
  expect(ci).toContain("pnpm check");
  expect(ci).toContain("verify-pr-conventions.mjs");
  expect(ci).not.toContain("pull_request_target");
  expect(ci).not.toContain("secrets.");
});

test("Husky entrypoints invoke installed local runners and stop on a failing check without a push", () => {
  const dir = mkdtempSync(join(tmpdir(), "astro-judge-"));
  process.stdout.write(`Judge scratch: ${dir}\n`);
  const message = join(dir, "commit.txt");
  writeFileSync(message, "fix: restore checks\n");
  writeFileSync(join(dir, "git"), '#!/bin/sh\nprintf "fix/harness\\n"\n', {
    mode: 0o755,
  });
  // Only substitute dependency runners; run the actual hooks and actual judge.
  // This verifies wiring/exit behavior without modifying a Git index or remote.
  writeFileSync(
    join(dir, "pnpm"),
    '#!/bin/sh\nprintf "%s\\n" "$*"\nexit "${JUDGE_TEST_EXIT:-0}"\n',
    { mode: 0o755 },
  );
  for (const [name, args, expected] of [
    ["pre-commit", [], "exec lint-staged"],
    ["commit-msg", [message], "exec commitlint --edit"],
    ["pre-push", [], "check"],
  ] as const) {
    const env = { ...process.env, PATH: `${dir}:${process.env.PATH}` };
    const valid = spawnSync("sh", [`.husky/${name}`, ...args], {
      encoding: "utf8",
      env,
    });
    expect(valid.status).toBe(0);
    expect(valid.stdout).toContain(expected);
    const invalid = spawnSync("sh", [`.husky/${name}`, ...args], {
      encoding: "utf8",
      env: { ...env, JUDGE_TEST_EXIT: "1" },
    });
    expect(invalid.status).toBe(1);
    if (name === "pre-commit")
      expect(invalid.stdout).not.toContain("typecheck");
  }
});
