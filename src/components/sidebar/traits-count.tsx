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

export function TraitsCount({ type }: { type: 2 | 4 }) {
  const { filters, setMinActive2Traits, setMinActive4Traits } = useFilters();

  const rawValue =
    type === 2 ? filters.minActive2Traits : filters.minActive4Traits;
  const currentValue = rawValue ? String(rawValue) : undefined;

  function setValue(value: string) {
    if (type === 2) {
      setMinActive2Traits(Number(value));
    } else {
      setMinActive4Traits(Number(value));
    }
  }

  return (
    <Select value={currentValue} onValueChange={setValue}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder={`Select ${type}-trait count`} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Counts</SelectLabel>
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
