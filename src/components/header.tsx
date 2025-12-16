"use client";

import { Info } from "lucide-react";

import { useFilters } from "@/hooks/use-filters";

import { CopyrightInformation } from "./copyright-information";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";

export function Header() {
  const { resultsCount } = useFilters();

  return (
    <header className="flex w-full flex-row items-center justify-center gap-2 px-4 py-3">
      <SidebarTrigger size="icon" />
      <Separator orientation="vertical" className="my-2" />
      <span className="text-muted-foreground p-2 text-sm">
        {resultsCount ? `${resultsCount} results` : "..."}
      </span>

      <CopyrightInformation>
        <Button variant="ghost" size="icon" className="ml-auto">
          <Info />
        </Button>
      </CopyrightInformation>
      <ModeToggle />
    </header>
  );
}
