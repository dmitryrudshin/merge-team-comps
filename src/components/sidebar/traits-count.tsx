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

import { useFilters } from "../providers/filters-provider";
import { useSidebar } from "../ui/sidebar";

export function TraitsCount({ type }: { type: 2 | 4 }) {
  const { filters, setMinActive2Traits, setMinActive4Traits } = useFilters();
  const { state } = useSidebar();

  const isCollapsed = state === "collapsed";

  if (isCollapsed) {
    return null;
  }

  const rawValue =
    type === 2 ? filters.minActive2Traits : filters.minActive4Traits;
  const currentValue = rawValue ? String(rawValue) : "0";

  function setValue(value: string) {
    const numericValue = value === "0" ? null : Number(value);

    if (type === 2) {
      setMinActive2Traits(numericValue);
    } else {
      setMinActive4Traits(numericValue);
    }
  }
  return (
    <Select value={currentValue} onValueChange={setValue}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder={`Select ${type}-trait count`} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{`${type}-trait counts`}</SelectLabel>
          <SelectItem value="0">Any</SelectItem>
          <SelectItem value="1">1</SelectItem>
          <SelectItem value="2">2</SelectItem>
          <SelectItem value="3">3</SelectItem>
          <SelectItem value="4">4</SelectItem>
          <SelectItem value="5">5</SelectItem>
          <SelectItem value="6">6</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
