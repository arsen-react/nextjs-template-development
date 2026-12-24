import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import { expect, it } from "vitest";
import { renderWithTexts } from "@/test-utils";
import { ThemeSwitch } from "./theme-switch";

it("switches the theme and back", async () => {
  const user = userEvent.setup();
  renderWithTexts(
    <ThemeProvider attribute="class" defaultTheme="light">
      <ThemeSwitch />
    </ThemeProvider>,
  );
  const button = screen.getByRole("button", { name: "Switch theme" });

  await user.click(button);
  expect(document.documentElement).toHaveClass("dark");

  await user.click(button);
  expect(document.documentElement).toHaveClass("light");
});
