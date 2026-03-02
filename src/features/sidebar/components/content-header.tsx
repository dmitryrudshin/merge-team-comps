"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useFilters } from "@/hooks/use-filters";

export function ContentHeader() {
  const { resultsCount } = useFilters();

  return (
    <div className="flex w-full flex-row items-center gap-2 p-2">
      <SidebarTrigger size="icon" />
      <Separator orientation="vertical" className="my-2" />
      <span className="text-muted-foreground p-2 text-sm">
        {resultsCount ? `${resultsCount} results` : "..."}
      </span>
    </div>
  );
}
