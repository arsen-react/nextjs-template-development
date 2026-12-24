"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import {
  LANGUAGE_COOKIE_MAX_AGE_SECONDS,
  Language,
  SettingsCookie,
} from "./constants";

// Next.js renders the page again when an action changes a cookie
export async function setLanguageAction(language: Language) {
  const store = await cookies();
  store.set(SettingsCookie.Language, z.enum(Language).parse(language), {
    maxAge: LANGUAGE_COOKIE_MAX_AGE_SECONDS,
    sameSite: "lax",
  });
}
