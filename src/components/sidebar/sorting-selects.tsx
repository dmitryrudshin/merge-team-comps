"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SortDirection, SortField } from "@/lib/types";

import { useFilters } from "../providers/filters-provider";

export function SortingSelects() {
  const { sorting, setSortField, setSortDirection } = useFilters();

  function setSortFieldValue(value: SortField) {
    setSortField(value);
  }
  function setSortDirectionValue(value: SortDirection) {
    setSortDirection(value);
  }

  return (
    <>
      <Select value={sorting.field} onValueChange={setSortFieldValue}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Sort by..." />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fields</SelectLabel>
            <SelectItem value="id">ID</SelectItem>
            <SelectItem value="elixir">Elixir</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select value={sorting.direction} onValueChange={setSortDirectionValue}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select sorting direction" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Directions</SelectLabel>
            <SelectItem value="asc">Ascending</SelectItem>
            <SelectItem value="desc">Descending</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </>
  );
}
