"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icons, CryptoIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "./ui/sidebar";
import {
  Home,
  BarChart2,
  Wallet,
  History,
  Bot,
  Settings,
} from "lucide-react";
import { Separator } from "./ui/separator";

const links = [
  { href: "/", label: "Markets", icon: Home },
  { href: "/trade/BTC-USDT", label: "Trade", icon: BarChart2 },
  { href: "/portfolio", label: "Portfolio", icon: Wallet },
  { href: "/history", label: "History", icon: History },
];

const tools = [
    { href: "/tools/api-error-insights", label: "API Insights", icon: Bot },
]

export function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Icons.logo className="h-7 w-7 text-primary" />
          <span className="text-lg font-semibold text-foreground">
            CryptoTrade Pro
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))}
                  className="w-full justify-start"
                >
                  <a>
                    <link.icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <Separator className="my-4" />
        <p className="px-4 text-xs font-semibold uppercase text-muted-foreground/80 tracking-wider">Tools</p>
        <SidebarMenu className="mt-2">
            {tools.map((link) => (
                <SidebarMenuItem key={link.href}>
                <Link href={link.href} passHref legacyBehavior>
                    <SidebarMenuButton
                    asChild
                    isActive={pathname === link.href}
                    className="w-full justify-start"
                    >
                    <a>
                        <link.icon className="h-4 w-4" />
                        <span>{link.label}</span>
                    </a>
                    </SidebarMenuButton>
                </Link>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>

      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="w-full justify-start">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
