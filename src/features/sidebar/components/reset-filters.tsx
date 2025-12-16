"use client";
import { ListRestart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useFilters } from "@/hooks/use-filters";

export function ResetFilters() {
  const { resetFilters, resetSorting } = useFilters();

  return (
    <Button
      variant="outline"
      onClick={() => {
        resetFilters();
        resetSorting();
      }}
    >
      <ListRestart />
      Reset filters
    </Button>
  );
}
