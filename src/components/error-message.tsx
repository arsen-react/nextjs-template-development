"use client";

import { TriangleAlertIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

interface ErrorMessageProps {
  error: unknown;
  retry: () => void;
}

export function ErrorMessage({ error, retry }: ErrorMessageProps) {
  const t = useTranslations();

  return (
    <Empty role="alert">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <TriangleAlertIcon />
        </EmptyMedia>
        <EmptyTitle>{t("status.errorTitle")}</EmptyTitle>
        <EmptyDescription>{t("status.errorHint")}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={retry}>{t("status.retry")}</Button>
        {/* Shown to developers only */}
        {process.env.NODE_ENV === "development" ? (
          <code>{String(error)}</code>
        ) : null}
      </EmptyContent>
    </Empty>
  );
}
