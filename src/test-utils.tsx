import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { Language } from "@/lib/constants";
import en from "./i18n/locales/en.json";

export const renderWithTexts = (children: ReactNode) =>
  render(
    <NextIntlClientProvider locale={Language.English} messages={en}>
      {children}
    </NextIntlClientProvider>,
  );
