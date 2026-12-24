import { useTranslations } from "next-intl";
import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  const t = useTranslations("status");

  return <Spinner className="m-auto size-6" aria-label={t("loading")} />;
}
