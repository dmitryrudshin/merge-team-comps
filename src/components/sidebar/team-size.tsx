"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

import { useFilters } from "../providers/filters-provider";

export function TeamSize() {
  const { isCollapsed } = useSidebar();
  const { filters, setTeamSize } = useFilters();

  return (
    <RadioGroup
      value={filters.teamSize.toString()}
      onValueChange={(value) => setTeamSize(Number(value))}
      className={cn(
        "flex justify-center gap-0 transition-all",
        isCollapsed ? "w-full flex-col" : "flex-row items-center",
      )}
    >
      <RadioOption
        value="5"
        id="size-5"
        className={cn(
          isCollapsed
            ? "w-full rounded-t-md border-b-0 px-2"
            : "rounded-l-md border-r-0 px-4",
        )}
      >
        5
      </RadioOption>

      <RadioOption
        value="6"
        id="size-6"
        className={cn(
          isCollapsed ? "w-full border-x border-b-0 px-2" : "border-r-0 px-4",
        )}
      >
        6
      </RadioOption>

      <RadioOption
        value="7"
        id="size-7"
        className={cn(
          isCollapsed ? "w-full rounded-b-md px-2" : "rounded-r-md px-4",
        )}
      >
        7
      </RadioOption>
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
    <div className={cn("relative", className?.includes("w-full") && "w-full")}>
      <RadioGroupItem value={value} id={id} className="peer sr-only" />
      <Label
        htmlFor={id}
        className={cn(
          "border-input dark:hover:bg-input/50 dark:bg-input/30 flex cursor-pointer items-center justify-center border bg-transparent py-2 text-sm font-medium transition-all",
          "peer-data-[state=checked]:bg-primary dark:peer-data-[state=checked]:bg-primary",
          className,
        )}
      >
        {children}
      </Label>
    </div>
  );
}
