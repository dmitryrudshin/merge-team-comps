"use client";

import { ArrowDown, ArrowUp } from "lucide-react";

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
import { useSidebar } from "../ui/sidebar";

export function Sorting() {
  const { sorting, setSortField, setSortDirection } = useFilters();
  const { state } = useSidebar();

  const isCollapsed = state === "collapsed";

  if (isCollapsed) {
    return null;
  }

  return (
    <div className="flex w-full items-center gap-2">
      <Select
        value={sorting.field}
        onValueChange={(value: SortField) => setSortField(value)}
      >
        <SelectTrigger className="w-full">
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

      <Select
        value={sorting.direction}
        onValueChange={(value: SortDirection) => setSortDirection(value)}
      >
        <SelectTrigger>
          <SelectValue placeholder="Direction" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Direction</SelectLabel>
            <SelectItem value="asc">
              <ArrowUp />
            </SelectItem>
            <SelectItem value="desc">
              <ArrowDown />
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
