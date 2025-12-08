"use client";

import Image from "next/image";

import { useTooltip } from "@/hooks/use-tooltip";
import { TroopWithTraits } from "@/types";

import { useFilters } from "../providers/filters-provider";
import { TroopTooltip } from "../troop-tooltip";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { useSidebar } from "../ui/sidebar";

export function TroopCheckbox({ troop }: { troop: TroopWithTraits }) {
  const { filters, toggleTroop } = useFilters();
  const { isCollapsed } = useSidebar();

  const { getTooltipProps } = useTooltip();

  const isChecked = !!filters.requiredTroops.find(
    (requiredTroop) => requiredTroop === troop.id,
  );

  return (
    <Label
      className={`border-input cursor-pointer overflow-hidden rounded-lg grayscale transition hover:opacity-75 has-aria-checked:grayscale-0 ${isCollapsed ? "size-6 border" : "size-12 border-3"} `}
      {...getTooltipProps(<TroopTooltip {...troop} />)}
    >
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleTroop(troop.id)}
        className="hidden"
      />
      <Image
        src={`/troops/${troop.simplifiedName}.png`}
        width={128}
        height={128}
        alt={troop.name}
        className={`h-full w-full scale-[1.2] object-cover`}
      />
    </Label>
  );
}
