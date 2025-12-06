"use client";

import { ChevronDown } from "lucide-react";
import { ReactNode } from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  useSidebar,
} from "../ui/sidebar";

export function SidebarBox({
  label,
  hideOnCollapse,
  children,
}: {
  label: string;
  hideOnCollapse?: boolean;
  children: ReactNode;
}) {
  const { isCollapsed } = useSidebar();

  if (isCollapsed && hideOnCollapse) {
    return null;
  }

  return (
    <Collapsible defaultOpen className="group/collapsible">
      <SidebarGroup className="space-y-2">
        <SidebarGroupLabel asChild>
          <CollapsibleTrigger>
            {label}
            <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent className="space-y-1">
            {children}
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  );
}
