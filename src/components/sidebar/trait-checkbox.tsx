"use client";

import { Trait } from "@/lib/types";

import { useFilters } from "../providers/filters-provider";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

export function TraitCheckbox({ trait }: { trait: Trait }) {
  const { filters, toggleTrait } = useFilters();
  const isChecked = filters.requiredTraits.includes(trait.id);

  return (
    <Label className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-aria-checked:border-blue-600 has-aria-checked:bg-blue-50 dark:has-aria-checked:border-blue-900 dark:has-aria-checked:bg-blue-950">
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleTrait(trait.id)}
        className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
      />
      <div className="grid gap-1.5 font-normal">
        <p className="text-sm leading-none font-medium">{trait.name}</p>
        <p className="text-muted-foreground text-sm">{trait.id}</p>
      </div>
    </Label>
  );
}
