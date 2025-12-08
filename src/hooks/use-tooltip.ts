"use client";

import { ReactNode } from "react";

import { useTooltipContext } from "@/components/providers/tooltip-provider";

export function useTooltip() {
  const { showTooltip, hideTooltip, moveTooltip } = useTooltipContext();

  function getTooltipProps(content: ReactNode) {
    return {
      onMouseEnter: (event: React.MouseEvent) => showTooltip(content, event),
      onMouseLeave: () => hideTooltip(),
      onMouseMove: (event: React.MouseEvent) => moveTooltip(event),
    };
  }

  return { getTooltipProps };
}
