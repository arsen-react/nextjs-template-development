import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { setLanguageAction } from "@/lib/actions";
import { Language } from "@/lib/constants";
import { renderWithTexts } from "@/test-utils";
import { LanguageSwitch } from "./language-switch";

vi.mock("@/lib/actions", () => ({ setLanguageAction: vi.fn() }));

it("saves the chosen language", async () => {
  const user = userEvent.setup();
  renderWithTexts(<LanguageSwitch />);

  await user.click(screen.getByRole("button", { name: "Language: English" }));
  await user.click(
    await screen.findByRole("menuitemradio", { name: "Deutsch" }),
  );

  expect(setLanguageAction).toHaveBeenCalledWith(Language.German);
});
