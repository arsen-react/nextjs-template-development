import { useTranslations } from "next-intl";

export default function DashboardPage() {
  const t = useTranslations("nav");

  return <h1 className="text-2xl font-semibold">{t("dashboard")}</h1>;
}
