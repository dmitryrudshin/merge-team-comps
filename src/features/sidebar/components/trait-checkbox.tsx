"use client";

import Image from "next/image";

import { TraitInfoCard } from "@/components/trait-info-card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSidebar } from "@/components/ui/sidebar";
import { useFilters } from "@/hooks/use-filters";
import { Trait } from "@/types";

export function TraitCheckbox({ trait }: { trait: Trait }) {
  const { filters, toggleTrait, setTraitCount } = useFilters();
  const { isCollapsed } = useSidebar();

  const activeTrait = filters.requiredTraits.find(
    (requiredTrait) => requiredTrait.id === trait.id,
  );
  const isChecked = !!filters.requiredTraits.find(
    (requiredTrait) => requiredTrait.id === trait.id,
  );
  const count = activeTrait?.count ?? 1;

  return (
    <Label
      className={`hover:bg-accent/50 has-aria-checked:border-foreground/25 has-aria-checked:bg-accent flex cursor-pointer items-center rounded-lg border transition ${
        isCollapsed ? "size-8 justify-center" : "p-2"
      }`}
    >
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleTrait(trait.id)}
        className="peer sr-only"
      />
      <TraitInfoCard trait={trait} disableOnMobile>
        <div
          className={`flex w-full flex-row items-center gap-2 ${isCollapsed ? "justify-center" : ""}`}
        >
          <Image
            src={`/traits/color/${trait.simplifiedName}.webp`}
            width={64}
            height={64}
            alt={trait.name}
            className={`h-6 w-6 object-contain`}
          />

          {!isCollapsed && (
            <>
              <p className="grow text-sm font-medium">{trait.name}</p>

              {isChecked && (
                <Select
                  value={String(count)}
                  onValueChange={(value) =>
                    setTraitCount(trait.id, Number(value))
                  }
                >
                  <SelectTrigger className="border-foreground/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {trait.maxCount === 2 ? (
                      <SelectItem value={String(2)}>Maxed</SelectItem>
                    ) : (
                      <>
                        <SelectItem value={String(2)}>Active</SelectItem>
                        <SelectItem value={String(4)}>Maxed</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              )}
            </>
          )}
        </div>
      </TraitInfoCard>
    </Label>
  );
}
