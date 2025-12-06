import { ChevronDown } from "lucide-react";
import { ReactNode } from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { getTraits } from "@/lib/data/traits";
import { Trait } from "@/lib/types";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { Header } from "./header";
import { Sorting } from "./sorting-selects";
import { TraitCheckbox } from "./trait-checkbox";
import { TraitsCount } from "./traits-count";

export async function AppSidebar() {
  const traits: Trait[] = await getTraits();

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <Header />
        <SidebarBox label="Sort by">
          <Sorting />
        </SidebarBox>
        <SidebarBox label="Min. trait counts">
          <TraitsCount type={2} />
          <TraitsCount type={4} />
        </SidebarBox>
        <SidebarBox label="Required traits">
          {traits.map((trait) => (
            <TraitCheckbox key={trait.id} trait={trait} />
          ))}
        </SidebarBox>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}

function SidebarBox({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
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
