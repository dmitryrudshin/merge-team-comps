"use client";

import { ChevronsUpDown, Swords } from "lucide-react";
import { useTheme } from "next-themes";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { SidebarHeader, useSidebar } from "../ui/sidebar";
import { Switch } from "../ui/switch";

export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const { isCollapsed } = useSidebar();

  return (
    <SidebarHeader>
      <DropdownMenu>
        <DropdownMenuTrigger
          className={`bg-accent/50 hover:bg-accent focus-visible:ring-ring flex flex-row items-center gap-2 rounded-xl transition-colors focus-visible:ring-2 focus-visible:outline-none ${isCollapsed ? "bg-transparent" : "p-2"}`}
        >
          <Swords
            className={`bg-primary size-8 shrink-0 rounded-xl p-2 ${isCollapsed ? "" : "p-2"}`}
          />
          {!isCollapsed && (
            <>
              <h1 className="grow overflow-hidden text-left text-sm font-semibold whitespace-nowrap">
                Merge Team Comps
              </h1>
              <ChevronsUpDown className="size-4 shrink-0" />
            </>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent className="m-2 min-w-64">
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
          <DropdownMenuItem
            className="flex cursor-pointer items-center gap-2"
            onSelect={(e) => {
              // Prevent the menu from closing immediately if you want to see the animation,
              // otherwise remove e.preventDefault()
              e.preventDefault();
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
            }}
          >
            <Switch
              checked={resolvedTheme === "light"}
              // 'pointer-events-none' ensures the click passes through to the DropdownMenuItem
              className="pointer-events-none"
            />
            Use light theme
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuLabel>Links</DropdownMenuLabel>
          <DropdownMenuItem>Placeholder</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarHeader>
  );
}
