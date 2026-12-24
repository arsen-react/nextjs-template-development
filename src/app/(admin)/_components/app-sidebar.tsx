"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { navItems } from "../_lib/nav-items";

export function AppSidebar() {
  const t = useTranslations();
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar collapsible="icon" title={t("nav.main")}>
      <SidebarHeader>
        <Image
          src="/logo.svg"
          alt={t("nav.logo")}
          width={32}
          height={32}
          loading="eager"
        />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <nav aria-label={t("nav.main")}>
            <SidebarMenu>
              {navItems.map(({ path, Icon, label }) => (
                <SidebarMenuItem key={path}>
                  <SidebarMenuButton
                    render={<Link href={path} />}
                    isActive={pathname === path}
                    aria-current={pathname === path ? "page" : undefined}
                    tooltip={t(label)}
                    onClick={() => setOpenMobile(false)}
                  >
                    <Icon />
                    <span>{t(label)}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </nav>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
