import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("home") };
}

export default function HomePage() {
  const t = useTranslations("nav");

  return <h1 className="text-2xl font-semibold">{t("home")}</h1>;
}
