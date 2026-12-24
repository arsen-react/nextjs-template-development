import { z } from "zod";
import type { TranslationKey } from "@/i18n/types";
import type { NewPost } from "@/lib/types";

// Messages are translation keys
export const newPostSchema = z.object({
  userId: z.number("posts.authorRequired" satisfies TranslationKey),
  title: z
    .string()
    .trim()
    .min(1, "posts.postTitleRequired" satisfies TranslationKey),
  body: z
    .string()
    .trim()
    .min(1, "posts.textRequired" satisfies TranslationKey),
}) satisfies z.ZodType<NewPost>;
