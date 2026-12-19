#!/usr/bin/env node
/**
 * Claude Code PreToolUse hook: blocks destructive git commands before
 * Claude executes them via Bash.
 *
 * Wired up in .claude/settings.json. Ported from the git-guardrails-claude-code
 * skill's bash script to Node because this environment has no `jq` binary.
 */

const DANGEROUS_PATTERNS = [
  /git\s+(?:(?:-C|-c|--git-dir|--work-tree)\s+\S+\s+)*push\b/,
  /git\s+reset\s+--hard/,
  /git\s+clean\b.*-[a-z]*f[a-z]*\b/,
  /git\s+branch\s+-D/,
  /git\s+checkout\s+\./,
  /git\s+restore\s+\./,
  /push\s+--force/,
  /reset\s+--hard/,
];

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

try {
  const raw = await readStdin();
  const { tool_input: toolInput = {} } = JSON.parse(raw || "{}");
  const command = toolInput.command || "";

  for (const pattern of DANGEROUS_PATTERNS) {
    if (pattern.test(command)) {
      process.stderr.write(
        `BLOCKED: '${command}' matches dangerous pattern '${pattern}'. The user has prevented you from doing this.\n`,
      );
      process.exit(2);
    }
  }
} catch {
  process.stderr.write(
    "BLOCKED: Invalid hook input. Repair the hook payload before retrying.\n",
  );
  process.exit(2);
}
