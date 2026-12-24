import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("nav");

  return <h1 className="text-2xl font-semibold">{t("home")}</h1>;
}
