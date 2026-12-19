#!/usr/bin/env node
/**
 * Claude Code PreToolUse hook: deny Edit/Write/MultiEdit on files that must
 * only change through their own tooling, never by direct AI edit.
 *
 * Wired up in .claude/settings.json. Reads the hook event JSON from stdin,
 * checks the target file path against a protected list, and returns a
 * hookSpecificOutput.permissionDecision "deny" when it matches. Anything
 * that doesn't match is left untouched (no output, default allow).
 */

import { relative, resolve, sep } from "node:path";

const EXACT_FILES = new Set([
  "astro.config.mjs",
  "tsconfig.json",
  "eslint.config.mjs",
  ".prettierrc.json",
  ".prettierignore",
  "commitlint.config.mjs",
  "pnpm-lock.yaml",
]);

const PROTECTED_DIRS = [
  ".husky" + sep,
  "src" + sep + "components" + sep + "ui" + sep,
];

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

function isProtected(relPath) {
  if (EXACT_FILES.has(relPath)) return true;
  return PROTECTED_DIRS.some((dir) => relPath.startsWith(dir));
}

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason,
      },
    }),
  );
}

try {
  const raw = await readStdin();
  const { tool_input: toolInput = {} } = JSON.parse(raw || "{}");
  const file = toolInput.file_path;
  if (!file) process.exit(0);

  const projectRoot = process.cwd();
  const abs = resolve(file);
  if (!abs.startsWith(projectRoot + sep)) process.exit(0);

  const relPath = relative(projectRoot, abs);
  if (isProtected(relPath)) {
    deny(
      `${relPath} is a protected config/tooling file. It must be edited manually by the user, not by the AI. Ask the user to make this change themselves.`,
    );
  }
} catch {
  process.stderr.write(
    "BLOCKED: Invalid hook input. Repair the hook payload before retrying.\n",
  );
  process.exit(2);
}
