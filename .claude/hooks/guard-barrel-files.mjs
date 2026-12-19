#!/usr/bin/env node
/**
 * Claude Code PreToolUse hook: deny creating/editing barrel files
 * (index.ts / index.tsx that re-export), per the "Imports" section of
 * .claude/rules/folder-structure.md. Documented exceptions: src/utils/index.ts and the
 * Astro Actions registration entrypoint src/actions/index.ts.
 */

import { basename, relative, resolve, sep } from "node:path";

const BARREL_BASENAMES = new Set(["index.ts", "index.tsx"]);
const EXCEPTION_PATHS = new Set([
  "src" + sep + "utils" + sep + "index.ts",
  "src" + sep + "actions" + sep + "index.ts",
]);

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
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
  if (
    BARREL_BASENAMES.has(basename(relPath)) &&
    !EXCEPTION_PATHS.has(relPath)
  ) {
    deny(
      `${relPath} is a barrel file (index.ts/index.tsx). This project forbids barrel files per .claude/rules/folder-structure.md — the only exceptions are src/utils/index.ts and the Astro Actions entrypoint src/actions/index.ts. Use direct imports instead, or ask the user if this file is genuinely needed.`,
    );
  }
} catch {
  process.stderr.write(
    "BLOCKED: Invalid hook input. Repair the hook payload before retrying.\n",
  );
  process.exit(2);
}
