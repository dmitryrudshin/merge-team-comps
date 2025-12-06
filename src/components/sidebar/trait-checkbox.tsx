"use client";

import Image from "next/image";

import { Trait } from "@/lib/types";

import { useFilters } from "../providers/filters-provider";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { useSidebar } from "../ui/sidebar";

export function TraitCheckbox({ trait }: { trait: Trait }) {
  const { filters, toggleTrait } = useFilters();
  const { state } = useSidebar();

  const isChecked = filters.requiredTraits.includes(trait.id);
  const isCollapsed = state === "collapsed";

  return (
    <Label
      className={`hover:bg-accent/50 dark:has-aria-checked:bg-accent dark:has-aria-checked:border-foreground/25 has-aria-checked:border-foreground/25 has-aria-checked:bg-accent rounded-lg border transition ${isCollapsed ? "flex size-8 justify-center" : "p-2"} `}
    >
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleTrait(trait.id)}
        className="hidden"
      />
      <div
        className={`flex flex-row gap-2 ${isCollapsed ? "justify-center" : ""}`}
      >
        <Image
          src={`/traits/color/${trait.name}.webp`}
          width={64}
          height={64}
          alt={trait.name}
          className={`h-6 w-6 object-contain`}
        />
        {!isCollapsed && (
          <p className="text-sm font-medium">
            {trait.name.charAt(0).toUpperCase() + trait.name.slice(1)}
          </p>
        )}
      </div>
    </Label>
  );
}
