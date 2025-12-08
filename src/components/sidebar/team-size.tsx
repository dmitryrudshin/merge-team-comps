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
          isCollapsed ? "rounded-t-md border-b-0" : "rounded-l-md border-r-0",
        )}
      >
        5
      </RadioOption>

      <RadioOption
        value="6"
        id="size-6"
        className={cn(isCollapsed ? "border-x border-b-0" : "border-r-0")}
      >
        6
      </RadioOption>

      <RadioOption
        value="7"
        id="size-7"
        className={cn(isCollapsed ? "rounded-b-md" : "rounded-r-md")}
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
  const { isCollapsed } = useSidebar();

  return (
    <div>
      <RadioGroupItem value={value} id={id} className="peer sr-only" />
      <Label
        htmlFor={id}
        className={cn(
          "border-input dark:hover:bg-input/50 dark:bg-input/30 flex cursor-pointer items-center justify-center border bg-transparent py-2 text-sm font-medium transition-all",
          "peer-data-[state=checked]:bg-primary dark:peer-data-[state=checked]:bg-input",
          isCollapsed ? "w-full px-2 py-1" : "px-4",
          className,
        )}
      >
        {children}
      </Label>
    </div>
  );
}
