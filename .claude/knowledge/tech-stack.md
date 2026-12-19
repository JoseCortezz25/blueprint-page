# Tech stack

`package.json`, `pnpm-lock.yaml` and the config files are authoritative for
versions. This file records the choices and how they fit together.

## Runtime and UI

| Concern       | Choice                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------- |
| Framework     | Astro 7, static output by default, no server adapter                                        |
| Interactivity | React 19 islands through `@astrojs/react`                                                   |
| Styling       | Tailwind CSS 4 through `@tailwindcss/vite`, tokens in `src/styles/global.css`               |
| Components    | shadcn/ui on `@base-ui/react`, `class-variance-authority`, `tailwind-merge`, `lucide-react` |
| Validation    | Zod 4 (`astro/zod` inside Astro-owned schema APIs, `zod` elsewhere)                         |
| Language      | TypeScript 6 with `astro/tsconfigs/strict`, alias `@/*` to `src/*`                          |

## Quality tooling

| Concern       | Choice                                                                 |
| ------------- | ---------------------------------------------------------------------- |
| Lint          | ESLint 10 flat config, `typescript-eslint`, `eslint-plugin-astro`      |
| Format        | Prettier with the Astro and Tailwind plugins                           |
| Unit and UI   | Vitest 5, jsdom, Testing Library                                       |
| Component dev | Storybook 10 with the React renderer (covers React only, not `.astro`) |
| Git           | Husky, lint-staged, Commitlint (Conventional Commits)                  |
| Package mgr   | pnpm                                                                   |

## Commands

| Command                | Evidence it gives                                               |
| ---------------------- | --------------------------------------------------------------- |
| `pnpm check`           | format check, lint, typecheck and tests, stops on first failure |
| `pnpm typecheck`       | Astro and TypeScript diagnostics (`astro check`)                |
| `pnpm lint`            | ESLint over the repository                                      |
| `pnpm test`            | Deterministic Vitest suite, including hook and judge probes     |
| `pnpm test:smoke`      | Build plus static-output assertions                             |
| `pnpm build`           | Astro compilation and static output                             |
| `pnpm build-storybook` | React story compilation                                         |

A passing build proves compilation, not page semantics, keyboard behavior,
hydration or server authorization. Inspect the rendered page in a browser for page
changes, and report that check as pending when none was available.

## Enforcement layers

- **Claude hooks** (`.claude/settings.json`): guard secrets, config files, barrels
  and dangerous Git commands; format and lint the edited file; warn on naming.
- **Husky**: `pre-commit` (branch name, staged format and lint, typecheck),
  `commit-msg` (Conventional Commit, no AI attribution), `pre-push` (`pnpm check`).
- **CI** (`.github/workflows/pr-judge.yml`): PR convention judge, `pnpm check`,
  smoke build and Storybook build. Read-only permissions, no deployment.
- **PR verifier**: `node scripts/verify-pr-conventions.mjs --branch <name> --commit-file <path> --body <path>`
  runs offline. The PR body needs `## Linked Issue`, `## PR Type`, `## Summary`,
  `## Changes` and `## Test Plan`.

Branch names use a Conventional Commit type and a lowercase slug, such as
`fix/button-focus`. These checks are local and CI guardrails. Branch protection
that requires them is a maintainer setting.

## MCP servers

`shadcn`, `chrome-devtools` and `figma-desktop`, declared in `.mcp.json` for
Claude and `opencode.json` for OpenCode. Keep both lists identical. They start
through `npx` on demand and Figma needs the desktop app running locally.
