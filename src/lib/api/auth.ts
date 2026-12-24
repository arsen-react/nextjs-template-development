import "server-only";
import type { LoginRequest, LoginResponse } from "@/lib/types";

// Fake until there is a backend: accepts any login and sends nothing
export async function login(
  _credentials: LoginRequest,
): Promise<LoginResponse> {
  return { token: "fake-token" };
}
