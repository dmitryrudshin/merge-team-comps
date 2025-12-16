import { Swords } from "lucide-react";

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
import { TroopCheckbox } from "./troop-checkbox";

export async function AppSidebar() {
  const traits: Trait[] = await getTraits();
  const troops: TroopWithTraits[] = await getTroops();

  return (
    <Sidebar variant="inset">
      <SidebarHeader className="p-0 pb-2">
        <div className="bg-card flex flex-row items-center gap-2 rounded-lg border p-2">
          <div className="bg-primary flex aspect-square size-8 items-center justify-center rounded-lg">
            <Swords className="size-4" />
          </div>
          <div className="flex flex-col">
            <span className="truncate text-sm font-semibold">
              Merge Team Comps
            </span>
            <span className="truncate text-xs font-medium">Database</span>
          </div>
        </div>
      </SidebarHeader>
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
        <SidebarBox label="Required traits" defaultOpen>
          {traits.map((trait) => (
            <TraitCheckbox key={trait.id} trait={trait} />
          ))}
        </SidebarBox>
        <SidebarBox label="Required troops">
          <div className="flex flex-wrap justify-center gap-2">
            {troops.map((troop) => (
              <TroopCheckbox key={troop.id} troop={troop} />
            ))}
          </div>
        </SidebarBox>
      </SidebarContent>
      <SidebarFooter className="p-0 pt-2">
        <ResetFilters />
      </SidebarFooter>
    </Sidebar>
  );
}
