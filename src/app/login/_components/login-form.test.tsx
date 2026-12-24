import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithTexts } from "@/test-utils";
import { loginAction } from "../_lib/actions";
import { LoginForm } from "./login-form";

const replace = vi.fn();

vi.mock("../_lib/actions", () => ({ loginAction: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }));

async function submitForm(email: string, password: string) {
  const user = userEvent.setup();
  renderWithTexts(<LoginForm />);
  if (email) await user.type(screen.getByLabelText("Email"), email);
  if (password) await user.type(screen.getByLabelText("Password"), password);
  await user.click(screen.getByRole("button", { name: "Log in" }));
}

describe("LoginForm", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("asks for the email and password when they are empty", async () => {
    await submitForm("", "");

    expect(await screen.findByText("Enter your email")).toBeInTheDocument();
    expect(await screen.findByText("Enter your password")).toBeInTheDocument();
    expect(loginAction).not.toHaveBeenCalled();
  });

  it("logs in with the entered values and opens the dashboard", async () => {
    await submitForm("name@example.com", "secret");

    await vi.waitFor(() => expect(replace).toHaveBeenCalledWith("/dashboard"));
    expect(loginAction).toHaveBeenCalledWith({
      email: "name@example.com",
      password: "secret",
    });
  });

  it("shows an error when the login fails", async () => {
    vi.mocked(loginAction).mockRejectedValue(new Error("Wrong password"));
    await submitForm("name@example.com", "wrong");

    expect(await screen.findByRole("alert")).toHaveTextContent("Login failed");
    expect(replace).not.toHaveBeenCalled();
  });
});
