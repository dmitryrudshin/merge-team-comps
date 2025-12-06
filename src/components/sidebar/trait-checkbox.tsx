"use client";

import Image from "next/image";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trait } from "@/lib/types";

import { useFilters } from "../providers/filters-provider";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { useSidebar } from "../ui/sidebar";

export function TraitCheckbox({ trait }: { trait: Trait }) {
  const { filters, toggleTrait, setTraitCount } = useFilters();
  const { state } = useSidebar();

  const activeTrait = filters.requiredTraits.find((t) => t.id === trait.id);
  const isChecked = !!activeTrait;
  const count = activeTrait?.count ?? 1;

  const isCollapsed = state === "collapsed";

  return (
    <Label
      className={`hover:bg-accent/50 dark:has-aria-checked:bg-accent dark:has-aria-checked:border-foreground/25 has-aria-checked:border-foreground/25 has-aria-checked:bg-accent flex cursor-pointer items-center rounded-lg border transition ${
        isCollapsed ? "size-8 justify-center" : "p-2"
      }`}
    >
      <Checkbox
        checked={isChecked}
        onCheckedChange={() => toggleTrait(trait.id)}
        className="hidden"
      />

      <div
        className={`flex flex-1 flex-row items-center gap-2 ${isCollapsed ? "justify-center" : ""}`}
      >
        <Image
          src={`/traits/color/${trait.name}.webp`}
          width={64}
          height={64}
          alt={trait.name}
          className={`h-6 w-6 object-contain`}
        />

        {!isCollapsed && (
          <>
            <p className="flex-1 text-sm font-medium">
              {trait.name.charAt(0).toUpperCase() + trait.name.slice(1)}
            </p>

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
    </Label>
  );
}
