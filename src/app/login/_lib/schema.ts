import { z } from "zod";
import type { TranslationKey } from "@/i18n/types";
import type { LoginRequest } from "@/lib/types";

// Messages are translation keys
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "login.emailRequired" satisfies TranslationKey)
    .pipe(z.email("login.emailInvalid" satisfies TranslationKey)),
  password: z
    .string()
    .min(1, "login.passwordRequired" satisfies TranslationKey),
}) satisfies z.ZodType<LoginRequest>;
