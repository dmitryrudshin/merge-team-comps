"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useFilters } from "@/hooks/use-filters";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

export function SidebarNav() {
  const { resultsCount } = useFilters();
  const isMobile = useIsMobile();

  return (
    <div
      className={cn(
        "absolute top-0 right-0 left-0 z-10",
        "bg-background/80 flex flex-row items-center gap-2 backdrop-blur-sm",
        isMobile ? "w-full border-b p-2" : "m-2 w-min rounded-lg",
      )}
    >
      <SidebarTrigger size="icon" />
      <Separator orientation="vertical" className="mx-0 my-2" />
      <span className="text-muted-foreground p-2 text-sm text-nowrap">
        {resultsCount ? `${resultsCount} results` : "..."}
      </span>
    </div>
  );
}
