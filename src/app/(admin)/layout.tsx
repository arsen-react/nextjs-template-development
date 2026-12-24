import { cookies } from "next/headers";
import { getTranslations } from "next-intl/server";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeSwitch } from "@/components/theme-switch";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { SettingsCookie } from "@/lib/constants";
import { AppSidebar } from "./_components/app-sidebar";

export default async function AdminLayout({ children }: LayoutProps<"/">) {
  const [t, store] = await Promise.all([getTranslations("nav"), cookies()]);

  return (
    <SidebarProvider
      defaultOpen={store.get(SettingsCookie.Sidebar)?.value !== "false"}
    >
      {/* Visible only when reached with the keyboard */}
      <a
        href="#main-content"
        className="fixed top-2 left-2 z-50 rounded-lg bg-background px-4 py-2 shadow-md not-focus:sr-only"
      >
        {t("skipToContent")}
      </a>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background px-4">
          <SidebarTrigger aria-label={t("toggleSidebar")} />
          <div className="flex gap-1">
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
        </header>
        <div
          id="main-content"
          tabIndex={-1}
          className="flex flex-1 flex-col gap-6 p-4 outline-none md:p-6"
        >
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
