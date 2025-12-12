"use client";

import { useFilters } from "@/hooks/use-filters";

import { ModeToggle } from "./mode-toggle";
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
      <ModeToggle />
      {resultsCount && (
        <span className="text-muted-foreground ml-auto text-sm">
          {resultsCount} results
        </span>
      )}
    </header>
  );
}
