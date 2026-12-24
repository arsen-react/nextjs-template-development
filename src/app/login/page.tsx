import type { Metadata } from "next";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeSwitch } from "@/components/theme-switch";
import { LoginForm } from "./_components/login-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("login");
  return { title: t("title") };
}

export default function LoginPage() {
  const t = useTranslations("login");

  return (
    <main className="grid min-h-svh grid-rows-[auto_1fr] p-4">
      <div className="flex gap-1 justify-self-end">
        <LanguageSwitch />
        <ThemeSwitch />
      </div>
      <div className="w-full max-w-sm place-self-center pb-14">
        <Image src="/logo.svg" alt="" width={48} height={48} loading="eager" />
        <h1 className="mt-6 mb-8 text-2xl font-semibold">{t("title")}</h1>
        <LoginForm />
      </div>
    </main>
  );
}
