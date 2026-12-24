import type { Messages, NestedKeyOf, MessageKeys } from "next-intl";
import type { Language } from "@/lib/constants";
import type en from "./locales/en.json";

// Makes TypeScript report unknown translation keys
declare module "next-intl" {
  interface AppConfig {
    Locale: Language;
    Messages: typeof en;
  }
}

export type TranslationKey = MessageKeys<Messages, NestedKeyOf<Messages>>;
