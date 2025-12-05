import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { getTraits } from "@/lib/data/traits";
import { Trait } from "@/lib/types";

import { SortingSelects } from "./sorting-selects";
import { TraitCheckbox } from "./trait-checkbox";
import { TraitsCount } from "./traits-count";

export async function AppSidebar() {
  const traits: Trait[] = await getTraits();

  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup className="gap-4">
          <h1>Traits</h1>
          <SortingSelects />
          <TraitsCount type={2} />
          <TraitsCount type={4} />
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
