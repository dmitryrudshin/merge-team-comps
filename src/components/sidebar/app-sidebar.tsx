import { ReactNode } from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { getTraits } from "@/lib/data/traits";
import { Trait } from "@/lib/types";

import { Label } from "../ui/label";
import { SortingSelects } from "./sorting-selects";
import { TraitCheckbox } from "./trait-checkbox";
import { TraitsCount } from "./traits-count";

export async function AppSidebar() {
  const traits: Trait[] = await getTraits();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader />
      <SidebarContent>
        <SidebarBox label="Sorting">
          <SortingSelects />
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
    <SidebarGroup className="space-y-2">
      <Label>{label}</Label>
      {children}
    </SidebarGroup>
  );
}
