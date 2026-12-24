"use client";

import { useTranslations } from "next-intl";
import { useId, type ReactNode } from "react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import type { TranslationKey } from "@/i18n/types";

interface ControlProps {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
}

interface FormFieldProps {
  label: string;
  // The message is a translation key, set in the feature's schema
  error: { message?: string } | undefined;
  children: (controlProps: ControlProps) => ReactNode;
}

export function FormField({ label, error, children }: FormFieldProps) {
  const t = useTranslations();
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children({
        id,
        "aria-invalid": !!error,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error?.message ? (
        <FieldError id={errorId}>
          {t(error.message as TranslationKey)}
        </FieldError>
      ) : null}
    </Field>
  );
}
