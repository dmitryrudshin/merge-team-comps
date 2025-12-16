"use client";

import Image from "next/image";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useFilters } from "@/hooks/use-filters";
import { TroopWithTraits } from "@/types";

export function TroopCheckbox({ troop }: { troop: TroopWithTraits }) {
  const { filters, toggleTroop } = useFilters();

  const isChecked = !!filters.requiredTroops.find(
    (requiredTroop) => requiredTroop === troop.id,
  );

  return (
    <Label className="border-input size-12 cursor-pointer overflow-hidden rounded-lg border-3 grayscale transition hover:opacity-75 has-aria-checked:grayscale-0">
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleTroop(troop.id)}
        className="peer sr-only absolute"
      />
      <Image
        src={`/troops/${troop.simplifiedName}.png`}
        width={128}
        height={128}
        alt={troop.name}
        className="h-full w-full scale-[1.2] object-cover"
      />
    </Label>
  );
}
