#!/usr/bin/env node
// Local, deterministic checks. No repository mutation, credentials or network.
import { readFileSync } from "node:fs";
import process from "node:process";
import { pathToFileURL } from "node:url";

const types = "feat|fix|docs|chore|refactor|test|style|perf|ci|build|revert";
export function branchErrors(branch) {
  return new RegExp(`^(${types})/[a-z0-9]+([./-][a-z0-9]+)*$`).test(branch)
    ? []
    : [
        "branch must use a Conventional Commit type prefix and a lowercase slug (for example fix/button-focus)",
      ];
}
export function messageErrors(message) {
  const errors = [];
  const header = message.split(/\r?\n/)[0];
  if (!new RegExp(`^(${types})(\\([a-z0-9./-]+\\))?!?: .+$`).test(header)) {
    errors.push("commit header must be a Conventional Commit");
  }
  if (header.length > 100)
    errors.push("commit header must not exceed 100 characters");
  if (/co-authored-by\s*:/i.test(message))
    errors.push("Co-Authored-By trailers are not permitted");
  if (
    /(?:generated|written|authored|co-authored)\s+(?:with|by)\s+(?:an?\s+)?(?:ai|chatgpt|claude|codex|copilot)\b/i.test(
      message,
    )
  ) {
    errors.push("AI attribution is not permitted in commit messages");
  }
  return errors;
}
export function parseArgs(argv, allowed) {
  const args = {};
  for (let i = 0; i < argv.length; i += 2) {
    const flag = argv[i];
    if (
      !allowed.includes(flag) ||
      !argv[i + 1] ||
      argv[i + 1].startsWith("--") ||
      args[flag]
    ) {
      throw new Error(`Invalid or duplicate argument: ${flag}`);
    }
    args[flag] = argv[i + 1];
  }
  return args;
}
export function report(errors, success) {
  if (errors.length) {
    process.stderr.write(errors.map((error) => `- ${error}`).join("\n") + "\n");
    process.exitCode = 1;
  } else {
    process.stdout.write(success + "\n");
  }
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  if (process.argv.length === 3 && process.argv[2] === "--help") {
    process.stdout.write(
      "Usage: node scripts/verify-conventions.mjs --branch <name> and/or --message <file>\nChecks a lowercase typed branch name and/or a full Conventional Commit message (header <=100 characters, no attribution). Offline only.\n",
    );
    process.exit(0);
  }
  try {
    const args = parseArgs(process.argv.slice(2), ["--branch", "--message"]);
    if (!Object.keys(args).length)
      throw new Error(
        "Usage: node scripts/verify-conventions.mjs --branch <name> and/or --message <file>",
      );
    report(
      [
        ...(args["--branch"] ? branchErrors(args["--branch"]) : []),
        ...(args["--message"]
          ? messageErrors(readFileSync(args["--message"], "utf8"))
          : []),
      ],
      "Conventions: OK",
    );
  } catch (error) {
    report([error.message], "");
  }
}
