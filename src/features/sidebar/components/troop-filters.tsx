"use client";

import { Label } from "@/components/ui/label";
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectTrigger,
  MultiSelectValue,
} from "@/components/ui/multi-select";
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
          onValuesChange={(value) => setRequiredTroops(value)}
          defaultValues={filters.requiredTroops.map((id) => id.toString())}
        >
          <MultiSelectTrigger className="w-full max-w-[400px]">
            <MultiSelectValue
              placeholder="Select troops..."
              overflowBehavior="cutoff"
            />
          </MultiSelectTrigger>
          <MultiSelectContent search={false}>
            <MultiSelectGroup>
              {requiredOptions
                .sort((a, b) => a.label.localeCompare(b.label))
                .map((option) => (
                  <MultiSelectItem key={option.value} value={option.value}>
                    {option.label}
                  </MultiSelectItem>
                ))}
            </MultiSelectGroup>
          </MultiSelectContent>
        </MultiSelect>
      </div>
      <div className="space-y-2">
        <Label className="text-muted-foreground px-2 text-xs">Banned</Label>
        <MultiSelect
          onValuesChange={(value) => setBannedTroops(value)}
          defaultValues={filters.bannedTroops.map((id) => id.toString())}
        >
          <MultiSelectTrigger className="w-full max-w-[400px]">
            <MultiSelectValue
              placeholder="Select  troops..."
              overflowBehavior="cutoff"
            />
          </MultiSelectTrigger>
          <MultiSelectContent search={false}>
            <MultiSelectGroup>
              {bannedOptions
                .sort((a, b) => a.label.localeCompare(b.label))
                .map((option) => (
                  <MultiSelectItem key={option.value} value={option.value}>
                    {option.label}
                  </MultiSelectItem>
                ))}
            </MultiSelectGroup>
          </MultiSelectContent>
        </MultiSelect>
      </div>
    </div>
  );
}
