import { getRequestConfig } from "next-intl/server";
import { Language } from "@/lib/constants";
import { getLanguage } from "./get-language";
import type en from "./locales/en.json";

// The type reports a key that is missing in one of the languages
const loadMessages: Record<Language, () => Promise<{ default: typeof en }>> = {
  [Language.English]: () => import("./locales/en.json"),
  [Language.German]: () => import("./locales/de.json"),
};

// Used by next-intl, set in next.config.ts
export default getRequestConfig(async () => {
  const locale = await getLanguage();
  return { locale, messages: (await loadMessages[locale]()).default };
});
