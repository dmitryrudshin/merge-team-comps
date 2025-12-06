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
          {Array.from({ length: 6 }, (_, i) => (
            <SelectItem key={i + 1} value={String(i + 1)}>
              {i + 1}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
