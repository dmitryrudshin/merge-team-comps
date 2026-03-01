import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Trait, TroopWithTraits } from "@/types";

import { getTraits } from "../api/traits";
import { getTroops } from "../api/troops";
import { ResetFilters } from "./reset-filters";
import { SidebarBox } from "./sidebar-box";
import { Sorting } from "./sorting-selects";
import { TeamSize } from "./team-size";
import { TraitCheckbox } from "./trait-checkbox";
import { TraitCounts } from "./trait-counts";
import { TroopFilters } from "./troop-filters";

export async function AppSidebar() {
  const traits: Trait[] = await getTraits();
  const troops: TroopWithTraits[] = await getTroops();

  return (
    <Sidebar variant="inset">
      <SidebarHeader className="bg-transparent p-0 pb-2"></SidebarHeader>
      <SidebarContent className="space-y-1">
        <SidebarBox label="Sort by">
          <Sorting />
        </SidebarBox>
        <SidebarBox label="Team size">
          <TeamSize />
        </SidebarBox>
        <SidebarBox label="Min. trait counts">
          <TraitCounts />
        </SidebarBox>
        <SidebarBox label="Traits" defaultOpen>
          {traits.map((trait) => (
            <TraitCheckbox key={trait.id} trait={trait} />
          ))}
        </SidebarBox>
        <SidebarBox label="Troops">
          <TroopFilters troops={troops} />
        </SidebarBox>
      </SidebarContent>
      <SidebarFooter className="p-0 pt-2">
        <ResetFilters />
      </SidebarFooter>
    </Sidebar>
  );
}
