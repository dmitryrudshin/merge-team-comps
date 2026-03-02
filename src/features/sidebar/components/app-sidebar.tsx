import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Trait, TroopWithTraits } from "@/types";

import { getTraits } from "../api/traits";
import { getTroops } from "../api/troops";
import { BonusTraits } from "./bonus-traits";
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
    <Sidebar>
      <SidebarContent className="space-y-1 p-2">
        <SidebarBox label="Sort by">
          <Sorting />
        </SidebarBox>
        <SidebarBox label="Team size">
          <TeamSize />
        </SidebarBox>
        <SidebarBox label="Min. trait counts">
          <TraitCounts />
        </SidebarBox>
        <SidebarBox label="Bonus traits">
          <BonusTraits traits={traits} />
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
      <SidebarFooter className="p-2">
        <ResetFilters />
      </SidebarFooter>
    </Sidebar>
  );
}
