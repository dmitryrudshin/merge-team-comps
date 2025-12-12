"use client";

import {
  HoverCardContentProps,
  HoverCardProps,
  HoverCardTriggerProps,
} from "@radix-ui/react-hover-card";
import {
  PopoverContentProps,
  PopoverProps,
  PopoverTriggerProps,
} from "@radix-ui/react-popover";
import * as React from "react";
import { createContext, useContext } from "react";

import { useIsMobile } from "@/hooks/use-mobile";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

const InfoCardMobileContext = createContext<boolean | undefined>(undefined);

export const InfoCard = ({
  children,
  ...props
}: HoverCardProps & PopoverProps) => {
  const isMobile = useIsMobile();

  return (
    <InfoCardMobileContext.Provider value={isMobile}>
      {isMobile ? (
        <Popover {...props}>{children}</Popover>
      ) : (
        <HoverCard {...props}>{children}</HoverCard>
      )}
    </InfoCardMobileContext.Provider>
  );
};

export const InfoCardTrigger = (
  props: HoverCardTriggerProps & PopoverTriggerProps,
) => {
  const isMobile = useContext(InfoCardMobileContext);

  const isMobileResolved = isMobile === undefined ? false : isMobile;

  return isMobileResolved ? (
    <PopoverTrigger {...props} />
  ) : (
    <HoverCardTrigger {...props} />
  );
};

export const InfoCardContent = (
  props: HoverCardContentProps & PopoverContentProps,
) => {
  const isMobile = useContext(InfoCardMobileContext);
  const isMobileResolved = isMobile === undefined ? false : isMobile;

  return isMobileResolved ? (
    <PopoverContent className="m-1 shadow-md" {...props} />
  ) : (
    <HoverCardContent className="m-1 shadow-md" {...props} />
  );
};
