import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
} from "@/components/ui/sidebar";
import { getTraits } from "@/lib/data/traits";
import { getTroops } from "@/lib/data/troops";
import { Trait, TroopWithTraits } from "@/lib/types";

import { Header } from "./header";
import { SidebarBox } from "./sidebar-box";
import { Sorting } from "./sorting-selects";
import { TeamSize } from "./team-size";
import { TraitCheckbox } from "./trait-checkbox";
import { TraitsCount } from "./traits-count";
import { TroopCheckbox } from "./troop-checkbox";

export async function AppSidebar() {
  const traits: Trait[] = await getTraits();
  const troops: TroopWithTraits[] = await getTroops();

  return (
    <Sidebar collapsible="icon">
      <Header />
      <SidebarContent>
        <SidebarBox label="Team size">
          <TeamSize />
        </SidebarBox>
        <SidebarBox label="Sort by" hideOnCollapse>
          <Sorting />
        </SidebarBox>
        <SidebarBox label="Min. trait counts" hideOnCollapse>
          <TraitsCount type={2} />
          <TraitsCount type={4} />
        </SidebarBox>
        <SidebarBox label="Required traits">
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
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
