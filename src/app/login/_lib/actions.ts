"use server";

import { login } from "@/lib/api/auth";
import { saveToken } from "@/lib/api/token-cookie";
import type { LoginRequest } from "@/lib/types";
import { loginSchema } from "./schema";

export async function loginAction(credentials: LoginRequest) {
  const { token } = await login(loginSchema.parse(credentials));
  await saveToken(token);
}
