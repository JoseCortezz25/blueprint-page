---
name: ui-to-json
description: Turn wireframes or UI descriptions into detailed web_structure JSON prompts; refine an existing prompt or save it when explicitly requested. Produces a prompt, not application code.
---

# UI prompt JSON

## Gather and confirm

1. Inspect the supplied wireframe and functionality brief. If neither describes
   the interface structure, ask one focused question for that structure and wait.
2. Resolve missing functional requirements before aesthetic preferences. Ask one
   focused question at a time, at most two sentences, only for a consequential
   missing detail. Do not ask again for information already supplied. Match the
   user's conversation language; generated prompt artifacts default to English
   while preserving supplied product copy verbatim.
3. Confirm critical unknowns before producing the final prompt. Mark optional
   unspecified values as `"Unspecified"`; never turn assumptions into measured
   dimensions, approved copy, interactions or business rules.

## Build the complete JSON

Use the reference `tests/fixtures/ui-to-json-output.json` for the inherited
section/block shape. It is an illustrative brief, not a product specification.
The required root is `web_structure`; create only the sections the brief needs.

- Each section has its identity and `dimensions_and_style` where relevant:
  dimensions, spacing, background (solid/image/video/gradient), strokes (color,
  type and thickness), border radius and shadows.
- `header` describes logo/navigation and `elements`; interactive elements include
  text, position and `general_style` (typography, background, text color,
  dimensions, padding and radius).
- `hero_section` describes its background, `content.text_column`, supplied title
  and typography, calls to action and any `decorative_image` dimensions/position.
- `form` describes `structure`, `headers`, `input_fields` and their `style`,
  `functionality` (validation, submission, errors/success when specified) and
  `submit_button`. Functional behavior matters more than decoration.
- `footer` describes background and `sections`, including supplied navigation,
  legal copy, imagery or animation. Do not add unrequested forms or sections.
- Include supplied responsive behavior, interaction states, accessibility,
  personality/composition and constraints in the relevant blocks. Avoid generic
  visual filler; faithfully describe the brief's specific aesthetic.

Return valid, copyable JSON in a single `json` Markdown code block, with no code
implementation and no commentary inside the JSON. Preserve all confirmed copy,
measurements and behavior. On adjustment requests, apply the changes and return
the new complete JSON, not a fragment or patch; retain unaffected requirements.

## Save only on authorization

Default to chat output. Write a file only when the user explicitly requests saving
or supplies an output path. Use their requested path; when saving is requested
without a path, use `.claude/ui-to-json-output.json` for Claude Code or
`.opencode/ui-to-json-output.json` for OpenCode. In an unknown runtime ask for the
path. Saving the prompt does not authorize application implementation or tools
that publish it. Read back the saved file and verify it parses as JSON; report
the actual path. Respect configured guards rather than writing around a block.
