"use client";

import { ChevronsUpDown, Swords } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { SidebarHeader, useSidebar } from "../ui/sidebar";

export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const { state } = useSidebar();

  const isCollapsed = state === "collapsed";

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
                Merge Teamcomps
              </h1>
              <ChevronsUpDown className="size-4 shrink-0" />
            </>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            Theme: {resolvedTheme}
            {/* </Button> */}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Ok</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarHeader>
  );
}
