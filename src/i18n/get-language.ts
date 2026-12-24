import "server-only";
import { cookies, headers } from "next/headers";
import { Language, SettingsCookie } from "@/lib/constants";

const supported = Object.values(Language);

export async function getLanguage() {
  const saved = (await cookies()).get(SettingsCookie.Language)?.value;
  // For example "de-AT,de;q=0.9,en;q=0.8", with the preferred language first
  const accepted = (await headers()).get("accept-language")?.split(",") ?? [];
  for (const tag of [saved, ...accepted]) {
    const code = tag?.trim().split(/[-;]/)[0];
    const match = supported.find((language) => language === code);
    if (match) return match;
  }
  return Language.English;
}
