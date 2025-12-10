"use client";

import Image from "next/image";

import { TroopInfoCard } from "@/components/troop-info-card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useSidebar } from "@/components/ui/sidebar";
import { useFilters } from "@/hooks/use-filters";
import { TroopWithTraits } from "@/types";

export function TroopCheckbox({ troop }: { troop: TroopWithTraits }) {
  const { filters, toggleTroop } = useFilters();
  const { isCollapsed } = useSidebar();

  const isChecked = !!filters.requiredTroops.find(
    (requiredTroop) => requiredTroop === troop.id,
  );

  return (
    <Label
      className={`border-input cursor-pointer overflow-hidden rounded-lg grayscale transition hover:opacity-75 has-aria-checked:grayscale-0 ${isCollapsed ? "size-6 border" : "size-12 border-3"} `}
    >
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleTroop(troop.id)}
        className="peer sr-only"
      />
      <TroopInfoCard troop={troop} disableOnMobile>
        <Image
          src={`/troops/${troop.simplifiedName}.png`}
          width={128}
          height={128}
          alt={troop.name}
          className={`h-full w-full scale-[1.2] object-cover`}
        />
      </TroopInfoCard>
    </Label>
  );
}
