---
paths:
  - "src/actions/**/*.ts"
  - "src/**/*form*.{ts,tsx,astro}"
  - "src/**/*.schema.ts"
---

# Forms and mutations

Plain HTML forms are valid. Add React Hook Form only for complex React forms.

## Validation

- Define each Zod schema in a `<name>.schema.ts` file and infer the type from it.
- Validate every external input on the server, even when the client validated first.
- A schema is not authorization. Protected operations check the actor in the server handler.
- Return forbidden, invalid, missing and upstream failure as distinct results when
  the capability needs them.
- User-facing validation text comes from the capability's `messages.ts`.

## Astro Actions

- Register actions in `src/actions/index.ts` and nothing else in that file.
- Actions and HTML form calls to them need an on-demand rendered page and an adapter.
  Confirm both before adopting them.
- Use an endpoint for webhooks or a custom HTTP contract instead of an action.
- The handler returns an explicit public DTO. Never return a repository record.

```typescript
import { defineAction } from "astro:actions";
import { bookingSchema } from "@/features/booking/booking.schema";
import { createBooking } from "@/features/booking/booking.service";

export const server = {
  book: defineAction({
    accept: "form",
    input: bookingSchema,
    handler: async (input) => createBooking(input),
  }),
};
```
