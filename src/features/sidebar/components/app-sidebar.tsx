import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Trait, TroopWithTraits } from "@/types";

import { getTraits } from "../api/traits";
import { getTroops } from "../api/troops";
import { ResetFilters } from "./reset-filters";
import { SelectedTeam } from "./selected-team";
import { SidebarFilterList } from "./sidebar-filter-list";

export async function AppSidebar() {
  const traits: Trait[] = await getTraits();
  const troops: TroopWithTraits[] = await getTroops();

  return (
    <Sidebar>
      <SidebarContent className="space-y-1 p-2">
        <SelectedTeam troops={troops} />
        <SidebarFilterList traits={traits} troops={troops} />
      </SidebarContent>
      <SidebarFooter className="p-2">
        <ResetFilters />
      </SidebarFooter>
    </Sidebar>
  );
}
