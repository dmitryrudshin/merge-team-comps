"use client";

import { Label } from "@/components/ui/label";
import { MultiSelect } from "@/components/ui/multi-select";
import { useFilters } from "@/hooks/use-filters";
import { TroopWithTraits } from "@/types";

export function TroopFilters({ troops }: { troops: TroopWithTraits[] }) {
  const { filters, setRequiredTroops, setBannedTroops } = useFilters();

  const options = troops.map((troop) => ({
    label: troop.name,
    value: troop.id.toString(),
  }));

  const requiredOptions = options.filter(
    (option) => !filters.bannedTroops.includes(Number(option.value)),
  );

  const bannedOptions = options.filter(
    (option) => !filters.requiredTroops.includes(Number(option.value)),
  );

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <div className="space-y-2">
        <Label className="text-muted-foreground px-2 text-xs">Required</Label>
        <MultiSelect
          options={requiredOptions}
          onValueChange={(value) => setRequiredTroops(value)}
          defaultValue={filters.requiredTroops.map((id) => id.toString())}
          placeholder="Select required troops..."
          maxCount={0}
          singleLine
          className="bg-sidebar hover:bg-sidebar/50"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-muted-foreground px-2 text-xs">Banned</Label>
        <MultiSelect
          options={bannedOptions}
          onValueChange={(value) => setBannedTroops(value)}
          defaultValue={filters.bannedTroops.map((id) => id.toString())}
          placeholder="Select banned troops..."
          maxCount={0}
          singleLine
          className="bg-sidebar hover:bg-sidebar/50"
        />
      </div>
    </div>
  );
}
