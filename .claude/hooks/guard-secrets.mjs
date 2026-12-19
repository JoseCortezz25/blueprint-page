#!/usr/bin/env node
/**
 * Claude Code PreToolUse hook: deny Read/Edit/Write/MultiEdit on files
 * that likely hold secrets, so credentials never enter the model's
 * context or get modified by it.
 */

import { basename, relative, resolve, sep } from "node:path";

const SECRET_BASENAME_PATTERNS = [
  /^\.env(\..+)?$/,
  /\.pem$/,
  /\.key$/,
  /\.p12$/,
  /\.pfx$/,
  /credentials/i,
  /secrets?\.(json|ya?ml|toml)$/i,
];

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
  const name = basename(relPath);

  if (
    name !== ".env.example" &&
    name !== ".env.sample" &&
    SECRET_BASENAME_PATTERNS.some((pattern) => pattern.test(name))
  ) {
    deny(
      `${relPath} looks like a secrets/credentials file. It must never be read or edited by the AI. Ask the user to handle it directly.`,
    );
  }
} catch {
  process.stderr.write(
    "BLOCKED: Invalid hook input. Repair the hook payload before retrying.\n",
  );
  process.exit(2);
}
