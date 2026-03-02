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
        "flex flex-row items-center gap-1 rounded-lg backdrop-blur-sm",
        isMobile
          ? "bg-background/75 w-full border p-1"
          : "bg-background/50 w-min",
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
