#!/usr/bin/env node
// Best-effort PostToolUse cleanup. Diagnostics remain visible; the edit itself
// is not rolled back or blocked when formatting/linting cannot succeed.
import { execFileSync } from "node:child_process";
import { existsSync, realpathSync } from "node:fs";
import { resolve, sep } from "node:path";

const ESLINT_EXTENSIONS = /\.(ts|tsx|js|jsx|mjs|cjs|astro)$/;

function run(bin, args) {
  if (!existsSync(bin)) {
    process.stderr.write(
      `Cleanup warning: missing ${bin}; install project dependencies and rerun checks.\n`,
    );
    return;
  }
  try {
    execFileSync(bin, args, { encoding: "utf8", stdio: "pipe" });
  } catch (error) {
    process.stderr.write(
      `Cleanup warning: ${bin} failed. Rerun the corresponding project check.\n${error.stdout || ""}${error.stderr || error.message}\n`,
    );
  }
}

try {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  const { tool_input = {}, tool_response = {} } = JSON.parse(
    Buffer.concat(chunks).toString("utf8") || "{}",
  );
  const file = tool_response.filePath || tool_input.file_path;
  if (!file) process.exit(0);
  const root = realpathSync(process.cwd());
  const abs = realpathSync(resolve(file));
  if (!abs.startsWith(root + sep)) process.exit(0);
  run(resolve(root, "node_modules/.bin/prettier"), [
    "--write",
    "--ignore-unknown",
    abs,
  ]);
  if (ESLINT_EXTENSIONS.test(abs)) {
    run(resolve(root, "node_modules/.bin/eslint"), [
      "--fix",
      "--no-warn-ignored",
      abs,
    ]);
  }
} catch (error) {
  process.stderr.write(`Cleanup warning: ${error.message}\n`);
}
