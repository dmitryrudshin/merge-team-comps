"use client";

import { ArrowDown, ArrowUp, LucideIcon } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFilters } from "@/hooks/use-filters";
import { SortDirection, SortableFieldKey } from "@/types";

const FIELD_LABELS = {
  id: "ID",
  elixir: "Elixir",
} satisfies Record<SortableFieldKey, string>;

const DIRECTION_ICONS = {
  asc: ArrowUp,
  desc: ArrowDown,
} satisfies Record<SortDirection, LucideIcon>;

export function Sorting() {
  const { sorting, setSortField, setSortDirection } = useFilters();

  return (
    <div className="flex w-full items-center gap-2">
      <Select
        value={sorting.field}
        onValueChange={(value: SortableFieldKey) => setSortField(value)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Sort by..." />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fields</SelectLabel>
            {Object.entries(FIELD_LABELS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select
        value={sorting.direction}
        onValueChange={(value: SortDirection) => setSortDirection(value)}
      >
        <SelectTrigger>
          <SelectValue placeholder="Sort direction" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Sort direction</SelectLabel>
            {Object.entries(DIRECTION_ICONS).map(([value, Icon]) => (
              <SelectItem key={value} value={value}>
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                </div>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
