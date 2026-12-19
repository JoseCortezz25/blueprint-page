import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { Button } from "./ui/button";

test("an enabled button exposes its label and handles a click", async () => {
  const onClick = vi.fn();
  const user = userEvent.setup();
  render(<Button onClick={onClick}>Continue</Button>);

  await user.click(screen.getByRole("button", { name: "Continue" }));

  expect(onClick).toHaveBeenCalledOnce();
});

test("a disabled button cannot trigger its action", async () => {
  const onClick = vi.fn();
  const user = userEvent.setup();
  render(
    <Button disabled onClick={onClick}>
      Continue
    </Button>,
  );

  const button = screen.getByRole("button", { name: "Continue" });
  expect(button).toBeDisabled();
  await user.click(button);

  expect(onClick).not.toHaveBeenCalled();
});
