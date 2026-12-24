import { FileTextIcon, HouseIcon, LayoutDashboardIcon } from "lucide-react";
import { paths } from "@/lib/paths";

// Labels are translation keys
export const navItems = [
  { path: paths.home, Icon: HouseIcon, label: "nav.home" },
  { path: paths.dashboard, Icon: LayoutDashboardIcon, label: "nav.dashboard" },
  { path: paths.posts, Icon: FileTextIcon, label: "nav.posts" },
] as const;
