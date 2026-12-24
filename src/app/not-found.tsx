import type { Metadata } from "next";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { paths } from "@/lib/paths";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("status");
  return { title: t("notFoundTitle") };
}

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
