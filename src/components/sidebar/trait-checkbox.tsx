"use client";

import Image from "next/image";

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
        className="hidden"
      />
      <div className="flex flex-row gap-2">
        <Image
          src={`/traits/${trait.name}.webp`}
          width={64}
          height={64}
          alt={trait.name}
          className={`w-6`}
        />
        <p className="text-sm font-medium">{trait.name}</p>
      </div>
    </Label>
  );
}
