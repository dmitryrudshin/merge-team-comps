"use client";

import { useFilters } from "@/hooks/use-filters";

import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";

export function ContentHeader() {
  const { resultsCount } = useFilters();

  return (
    <div className="flex w-full flex-row items-center gap-2 px-4 py-3">
      <SidebarTrigger size="icon" />
      <Separator orientation="vertical" className="my-2" />
      <span className="text-muted-foreground p-2 text-sm">
        {resultsCount ? `${resultsCount} results` : "..."}
      </span>
    </div>
  );
}
