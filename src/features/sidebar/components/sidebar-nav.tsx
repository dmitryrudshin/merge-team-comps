"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useFilters } from "@/hooks/use-filters";

export function SidebarNav() {
  const { resultsCount } = useFilters();

  return (
    <div className="bg-background/75 flex w-full flex-row items-center gap-1 rounded-lg border p-1 backdrop-blur-sm md:w-min">
      <SidebarTrigger size="icon" />
      <Separator orientation="vertical" className="mx-0 my-2" />
      <span className="text-muted-foreground p-2 text-sm text-nowrap">
        {resultsCount ? `${resultsCount} results` : "..."}
      </span>
    </div>
  );
}
