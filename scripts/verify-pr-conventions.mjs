#!/usr/bin/env node
// Usage: --branch <name> --commit-file <file> --body <file>
// CI alternative: --event <GitHub event JSON file> --commit-file <file>.
// Validates supplied local files only; never contacts GitHub or uses a token.
import { readFileSync } from "node:fs";
import process from "node:process";
import {
  branchErrors,
  messageErrors,
  parseArgs,
  report,
} from "./verify-conventions.mjs";

if (process.argv.length === 3 && process.argv[2] === "--help") {
  process.stdout.write(
    "Usage: node scripts/verify-pr-conventions.mjs --commit-file <file> (--branch <name> --body <file> | --event <file>)\nValidates head commit, branch, and nonempty Linked Issue, PR Type, Summary, Changes, Test Plan Markdown sections. Offline only.\n",
  );
  process.exit(0);
}

try {
  const args = parseArgs(process.argv.slice(2), [
    "--branch",
    "--commit-file",
    "--body",
    "--event",
  ]);
  if (
    !args["--commit-file"] ||
    (args["--event"] && (args["--branch"] || args["--body"]))
  ) {
    throw new Error(
      "Supply --commit-file plus either --event or both --branch and --body",
    );
  }
  const pr = args["--event"]
    ? JSON.parse(readFileSync(args["--event"], "utf8")).pull_request
    : undefined;
  const branch = pr ? pr.head?.ref : args["--branch"];
  const body = pr
    ? pr.body
    : args["--body"] && readFileSync(args["--body"], "utf8");
  if (typeof branch !== "string" || typeof body !== "string")
    throw new Error("PR branch and body are required");
  const errors = [
    ...branchErrors(branch),
    ...messageErrors(readFileSync(args["--commit-file"], "utf8")),
  ];
  for (const section of [
    "Linked Issue",
    "PR Type",
    "Summary",
    "Changes",
    "Test Plan",
  ]) {
    // Require an actual Markdown section with nonempty content, not a passing
    // mention of its label elsewhere in the description.
    const sectionPattern = new RegExp(
      `^## ${section}\\s*\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`,
      "m",
    );
    if (!sectionPattern.exec(body)?.[1].trim())
      errors.push(`PR body missing or empty section: ${section}`);
  }
  report(errors, "PR conventions: OK");
} catch (error) {
  report([error.message], "");
}
