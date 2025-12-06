"use client";

import Image from "next/image";

import { TroopWithTraits } from "@/lib/types";
import { getTroopImageFilename } from "@/utils/getTroopImageFilename";

import { useFilters } from "../providers/filters-provider";
import { TroopTooltip } from "../troop-tooltip";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { useSidebar } from "../ui/sidebar";
import { Tooltip, TooltipTrigger } from "../ui/tooltip";

export function TroopCheckbox({ troop }: { troop: TroopWithTraits }) {
  const { filters, toggleTroop } = useFilters();
  const { isCollapsed } = useSidebar();

  const isChecked = !!filters.requiredTroops.find(
    (requiredTroop) => requiredTroop === troop.id,
  );

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Label
          className={`border-input cursor-pointer overflow-hidden rounded-lg grayscale transition hover:opacity-75 has-aria-checked:grayscale-0 ${isCollapsed ? "size-6 border" : "size-12 border-3"} `}
        >
          <Checkbox
            checked={isChecked}
            onCheckedChange={() => toggleTroop(troop.id)}
            className="hidden"
          />
          <Image
            src={`/troops/${getTroopImageFilename(troop.name)}.png`}
            width={128}
            height={128}
            alt={troop.name}
            className={`h-full w-full scale-[1.2] object-cover`}
          />
        </Label>
      </TooltipTrigger>
      <TroopTooltip troop={troop} />
    </Tooltip>
  );
}
