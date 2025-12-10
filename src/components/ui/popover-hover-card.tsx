import { ReactNode } from "react";

import { useIsMobile } from "@/hooks/use-mobile";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export function PopoverHoverCard({
  trigger,
  children,
  disableOnMobile = false,
}: {
  trigger: ReactNode;
  children: ReactNode;
  disableOnMobile?: boolean;
}) {
  const isMobile = useIsMobile();

  if (isMobile && !disableOnMobile) {
    return (
      <Popover>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent>{children}</PopoverContent>
      </Popover>
    );
  }

  return (
    <HoverCard>
      <HoverCardTrigger asChild>{trigger}</HoverCardTrigger>
      <HoverCardContent>{children}</HoverCardContent>
    </HoverCard>
  );
}
