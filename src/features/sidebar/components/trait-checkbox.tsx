"use client";

import Image from "next/image";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFilters } from "@/hooks/use-filters";
import { cn } from "@/lib/utils";
import { Trait } from "@/types";
import { getTraitsActivation } from "@/utils/getTraitsActivation";

export function TraitCheckbox({ trait }: { trait: Trait }) {
  const { filters, toggleTrait, setTraitCount } = useFilters();

  const activeTrait = filters.requiredTraits.find(
    (requiredTrait) => requiredTrait.id === trait.id,
  );
  const isChecked = !!filters.requiredTraits.find(
    (requiredTrait) => requiredTrait.id === trait.id,
  );
  const count = activeTrait?.count ?? 1;

  return (
    <Label
      className={cn(
        "bg-sidebar flex cursor-pointer items-stretch rounded-lg",
        "has-aria-checked:bg-sidebar/50",
        "ring-border ring-inset has-aria-checked:ring-1",
        "transition hover:opacity-75",
      )}
    >
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleTrait(trait.id)}
        className="peer sr-only absolute"
      />
      <div className="flex w-full flex-row items-center gap-2 p-2">
        <Image
          src={`/traits/color/${trait.simplifiedName}.webp`}
          width={64}
          height={64}
          alt={trait.name}
          className={`h-4 w-4 object-contain`}
        />

        <p className="grow text-xs font-medium">{trait.name}</p>
      </div>
      {isChecked && (
        <Select
          value={String(count)}
          onValueChange={(value) => setTraitCount(trait.id, Number(value))}
        >
          <SelectTrigger className="h-full! border-none bg-transparent!">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {getTraitsActivation(trait.maxCount).map((tier) => (
              <SelectItem
                key={tier.value}
                value={String(tier.value)}
                className="w-full"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span>{tier.label}</span>
                  <span className="text-muted-foreground/50">
                    ({tier.value}/{trait.maxCount})
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </Label>
  );
}
