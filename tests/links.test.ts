import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { expect, test } from "vitest";

const ROOTS = [
  "AGENTS.md",
  "CLAUDE.md",
  "RULES.md",
  "README.md",
  "docs",
  ".claude/knowledge",
  ".claude/rules",
  ".claude/agents",
  ".claude/commands",
  ".opencode/agents",
  ".opencode/commands",
  ".agents/skills",
];
// Paths that are produced on demand, not shipped.
const OPTIONAL = [
  /^docs\/features\//,
  /^\.claude\/(plans|reports|tasks)\//,
  /^\.(claude|opencode)\/ui-to-json-output\.json$/,
];
const REPO_PATH =
  /^(?:\.claude|\.agents|\.opencode|docs)\/[\w./@-]*[\w/]$|^(?:RULES|AGENTS|CLAUDE)\.md$/;

function markdownFiles(path: string): string[] {
  if (!existsSync(path)) return [];
  if (statSync(path).isFile()) return path.endsWith(".md") ? [path] : [];
  return readdirSync(path).flatMap((name) => markdownFiles(join(path, name)));
}

function references(file: string) {
  const text = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
  const found: { target: string; from: string }[] = [];
  for (const [, link] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(link)) continue;
    found.push({
      target: resolve(dirname(file), link.split("#")[0]),
      from: file,
    });
  }
  for (const [, token] of text.matchAll(/`([^`\s]+)`/g)) {
    if (/[*<>{}]/.test(token) || !REPO_PATH.test(token)) continue;
    if (OPTIONAL.some((pattern) => pattern.test(token))) continue;
    found.push({ target: resolve(token), from: file });
  }
  return found;
}

test("local links and repository paths in harness documents resolve", () => {
  const missing = ROOTS.flatMap(markdownFiles)
    .flatMap(references)
    .filter(({ target }) => !existsSync(target))
    .map(
      ({ target, from }) => `${from} -> ${target.replace(`${resolve()}/`, "")}`,
    );
  expect(missing).toEqual([]);
});

test("no document is named after the framework", () => {
  const stackNamed = ["docs", ".claude/knowledge", ".claude/rules"]
    .flatMap(markdownFiles)
    .filter((file) =>
      /(^|\/)(astro|nextjs|harness-adaptation)\.md$/.test(file),
    );
  expect(stackNamed).toEqual([]);
});
