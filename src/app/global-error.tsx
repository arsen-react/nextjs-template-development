"use client";

import { NextIntlClientProvider } from "next-intl";
import { ErrorMessage } from "@/components/error-message";
import en from "@/i18n/locales/en.json";
import { Language } from "@/lib/constants";
import { font } from "./fonts";
import "./globals.css";

interface GlobalErrorProps {
  error: unknown;
  retry: () => void;
}

// Replaces the root layout when it fails, so the chosen language is not known here
export default function GlobalError({ error, retry }: GlobalErrorProps) {
  return (
    <html lang={Language.English} className={font.variable}>
      <body>
        <title>{en.status.errorTitle}</title>
        <NextIntlClientProvider locale={Language.English} messages={en}>
          <main className="flex min-h-svh">
            <ErrorMessage error={error} retry={retry} />
          </main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
