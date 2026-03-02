"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFilters } from "@/hooks/use-filters";
import { COMBINATION_SIZES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function TeamSize() {
  const { filters, setTeamSize } = useFilters();

  return (
    <RadioGroup
      value={filters.teamSize.toString()}
      onValueChange={(value) => setTeamSize(Number(value))}
      className="flex flex-row items-center justify-center gap-0 transition-all"
    >
      {COMBINATION_SIZES.map((size, index) => {
        const isFirst = index === 0;
        const isLast = index === COMBINATION_SIZES.length - 1;

        return (
          <RadioOption
            key={size}
            value={size.toString()}
            id={`size-${size}`}
            className={cn(
              !isLast && "border-r-0",
              isFirst && "rounded-l-md",
              isLast && "rounded-r-md",
            )}
          >
            {size}
          </RadioOption>
        );
      })}
    </RadioGroup>
  );
}

function RadioOption({
  value,
  id,
  className,
  children,
}: {
  value: string;
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <RadioGroupItem value={value} id={id} className="peer sr-only!" />
      <Label
        htmlFor={id}
        className={cn(
          "border-input dark:hover:bg-input/50 dark:bg-input/30 flex cursor-pointer items-center justify-center border bg-transparent py-2 text-sm font-medium transition-all",
          "peer-data-[state=checked]:bg-primary dark:peer-data-[state=checked]:bg-input",
          "px-4",
          className,
        )}
      >
        {children}
      </Label>
    </div>
  );
}
