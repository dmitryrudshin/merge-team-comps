"use client";

import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectTrigger,
  MultiSelectValue,
} from "@/components/ui/multi-select";
import { useFilters } from "@/hooks/use-filters";
import type { Trait } from "@/types";

export function BonusTraits({ traits }: { traits: Trait[] }) {
  const { filters, setBonusTraits } = useFilters();

  const options = traits.map((trait) => ({
    label: trait.name,
    value: trait.id.toString(),
  }));

  return (
    <div className="flex flex-col gap-2">
      <span className="text-muted-foreground text-xs">
        Bonus traits from rulers/modifiers (e.g. Barbarian King counts as Clan),
        trait emblems or trait dummies
      </span>
      <MultiSelect
        onValuesChange={(value) => setBonusTraits(value)}
        values={filters.bonusTraits.map((id) => id.toString())}
      >
        <MultiSelectTrigger className="w-full">
          <MultiSelectValue
            placeholder="Select traits..."
            overflowBehavior="cutoff"
          />
        </MultiSelectTrigger>
        <MultiSelectContent search={false}>
          <MultiSelectGroup>
            {options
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
  );
}
