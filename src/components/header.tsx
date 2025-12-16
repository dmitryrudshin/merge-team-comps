"use client";

import { Info } from "lucide-react";

import { useFilters } from "@/hooks/use-filters";

import { CopyrightInfo } from "./copyright-info";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";

export function Header() {
  const { resultsCount } = useFilters();

  return (
    <header className="flex w-full shrink-0 items-center gap-2 px-4 py-3">
      <SidebarTrigger size="icon" />
      <Separator
        orientation="vertical"
        className="data-[orientation=vertical]:h-4"
      />
      {resultsCount && (
        <span className="text-muted-foreground mr-auto p-2 text-sm">
          {resultsCount} results
        </span>
      )}

      <CopyrightInfo>
        <Button variant="ghost" size="icon">
          <Info />
        </Button>
      </CopyrightInfo>
      <ModeToggle />
    </header>
  );
}
