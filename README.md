# Astro application starter

Astro pages and layouts with React islands, TypeScript, Tailwind CSS,
shadcn/ui and Zod. Vitest covers logic and React components; Storybook documents
React UI. Static output is the default; a server adapter is a project decision.

## Start

Use the Node and pnpm versions declared in `package.json`.

```sh
pnpm install
pnpm dev
```

## Verify

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm build-storybook
```

Run `pnpm storybook` for interactive component development. See
[development](docs/guides/development.md) for check scope and limitations.

## Build with an AI assistant

Start Claude Code or OpenCode at the repository root. Both use the same
[project instructions](AGENTS.md); [setup and prompt examples](docs/guides/ai-harness.md)
explain entrypoints, commands and tool boundaries. MCP servers (`shadcn`, `chrome-devtools`, `figma-desktop`) are declared in
`.mcp.json` and `opencode.json`; no provider keys or paid model are configured.

## Documentation

- [Documentation index](docs/README.md): task-based reference routing and ownership.
- [Project knowledge](.claude/knowledge/architecture-patterns.md): rendering, data flow and file structure.
- [Project rules](.claude/rules/): naming, styling, copy, forms and Storybook conventions.
