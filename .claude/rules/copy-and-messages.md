---
paths:
  - "src/**/*.{ts,tsx,astro}"
---

# Copy and messages

Copy has one owner. Do not scatter literals through components that belong to a
real business capability.

## Rules

- A real business capability keeps one `messages.ts` next to its components and
  services. It holds labels, errors, descriptions and validation messages. Do not
  generate fictional domains to hold text.
- Shared actions and states used by several capabilities go in
  `src/config/messages.ts`, created only when that shared layer is needed.
- One-off editorial headings may stay with their page or content owner. A static
  landing does not need a text-map layer.
- Export descriptive nested objects with `as const`. Use functions for dynamic text
  and pluralization instead of concatenating strings in components.
- Preserve the language of supplied product copy. New technical artifacts, labels
  and comments default to English.

```typescript
export const BOOKING_MESSAGES = {
  form: { submit: "Book now" },
  errors: { dateTaken: "That date is already booked" },
  summary: (nights: number) => `${nights} night${nights === 1 ? "" : "s"}`,
} as const;
```
