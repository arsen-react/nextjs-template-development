import Link from "next/link";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { paths } from "@/lib/paths";

export default function NotFound() {
  const t = useTranslations("status");

  return (
    <main className="flex min-h-svh">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>
            <h1>{t("notFoundTitle")}</h1>
          </EmptyTitle>
          <EmptyDescription>{t("notFoundHint")}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link href={paths.home} className={buttonVariants()}>
            {t("goHome")}
          </Link>
        </EmptyContent>
      </Empty>
    </main>
  );
}
