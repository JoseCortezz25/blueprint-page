# File structure

## Current layout

```text
src/
├── pages/              # Routes. Thin composition boundary (404.astro, index.astro)
├── layouts/            # Astro layouts (base-layout.astro, markdown-layout.astro)
├── components/
│   ├── ui/             # Generated shadcn primitives. Protected, never hand-edited
│   ├── atoms/          # One presentational unit
│   ├── molecules/      # One coordinated UI task
│   ├── organisms/      # A complete feature section
│   └── layout/         # Shared page chrome (header, footer, navigation)
├── content/            # Content collections (schema in src/content.config.ts)
├── lib/                # Domain-independent helpers (utils.ts exports cn())
├── styles/             # global.css: Tailwind entry and design tokens
└── assets/             # Fonts and images processed by Astro
```

The atomic folders exist but stay empty until a real component needs them. Do not
manufacture atoms, molecules or organisms for a one-off section.

## Growth path

When a business capability exists, group it by capability:

```text
src/features/booking/
├── components/             # Feature UI, Astro or React
├── booking.schema.ts       # Transport validation
├── booking.service.ts      # Business operations
├── booking.repository.ts   # Only if the abstraction earns its cost
├── booking.messages.ts     # Copy owned by the capability
└── booking.test.ts
src/pages/booking.astro     # Thin composition of the feature
src/actions/index.ts        # Astro Actions registration, only when Actions are adopted
```

Features expose narrow interfaces. Shared UI and `lib` stay domain-independent.
Capabilities do not import each other's internals.

## Placement decisions

| Content                       | Location                                            |
| ----------------------------- | --------------------------------------------------- |
| Static page or route          | `src/pages/`                                        |
| Shared page chrome            | `src/layouts/` or `src/components/layout/`          |
| Reusable presentational piece | `src/components/atoms\|molecules\|organisms/`       |
| shadcn primitive              | `src/components/ui/` (added through the shadcn CLI) |
| Primitive story or test       | `src/components/` next to `ui/`, never inside it    |
| Capability story or test      | Next to its component                               |
| Cross-cutting helper          | `src/lib/`                                          |
| Structured editorial data     | `src/content/` plus `src/content.config.ts`         |
| Global styles and tokens      | `src/styles/global.css`                             |

Path alias: `@/*` resolves to `src/*`. Prefer explicit imports over re-exports.
