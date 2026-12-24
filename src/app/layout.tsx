import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { font } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  // Each page sets its own title, shown as "Posts | Next.js template"
  title: { template: "%s | Next.js template", default: "Next.js template" },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("settings"),
  ]);

  return (
    // next-themes sets the theme class before React starts
    <html lang={locale} className={font.variable} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" disableTransitionOnChange>
            <TooltipProvider>{children}</TooltipProvider>
            <Toaster containerAriaLabel={t("notifications")} />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
