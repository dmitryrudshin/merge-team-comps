import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { getTraits } from "@/lib/data/traits";
import { Trait } from "@/lib/types";

import { TraitCheckbox } from "./trait-checkbox";

export async function AppSidebar() {
  const traits: Trait[] = await getTraits();

  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup>
          <h1>Traits</h1>
          <div className="space-y-2">
            {traits.map((trait) => (
              <TraitCheckbox key={trait.id} trait={trait} />
            ))}
          </div>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
