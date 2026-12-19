import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test.each(["astro-plan", "astro-check", "figma-to-code", "ui-to-json"])(
  "%s preserves provider command parity",
  (name) => {
    const body = (provider: string) =>
      readFileSync(`.${provider}/commands/${name}.md`, "utf8").replace(
        /^---\n[\s\S]*?\n---\n/,
        "",
      );
    expect(body("claude")).toBe(body("opencode"));
  },
);

test("MCP servers are declared consistently for Claude and OpenCode", () => {
  const claude = JSON.parse(readFileSync(".mcp.json", "utf8")).mcpServers;
  const opencode = JSON.parse(readFileSync("opencode.json", "utf8")).mcp;
  expect(Object.keys(claude).sort()).toEqual([
    "chrome-devtools",
    "figma-desktop",
    "shadcn",
  ]);
  expect(Object.keys(opencode).sort()).toEqual(Object.keys(claude).sort());
  for (const [name, server] of Object.entries(opencode) as [
    string,
    { enabled: boolean; type: string; command?: string[]; url?: string },
  ][]) {
    expect(server.enabled).toBe(true);
    if (server.type === "remote") {
      expect(claude[name]).toEqual({ type: "http", url: server.url });
    } else {
      expect(claude[name].type).toBe("stdio");
      expect([claude[name].command, ...claude[name].args]).toEqual(
        server.command,
      );
    }
  }
});
