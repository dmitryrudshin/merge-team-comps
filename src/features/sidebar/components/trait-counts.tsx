"use client";

import { Label } from "@/components/ui/label";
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

export function TraitCounts() {
  const { filters, setMinActive2Traits, setMinActive4Traits } = useFilters();

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="space-y-2">
        <Label className="text-muted-foreground px-2 text-xs">
          2-trait counts
        </Label>
        <Select
          value={
            filters.minActive2Traits ? String(filters.minActive2Traits) : "0"
          }
          onValueChange={(val) =>
            setMinActive2Traits(val === "0" ? null : Number(val))
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select count" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>2-trait counts</SelectLabel>
              <SelectItem value="0">Any</SelectItem>
              {Array.from({ length: 6 }, (_, i) => i + 1).map((num) => (
                <SelectItem key={num} value={String(num)}>
                  {num}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-muted-foreground px-2 text-xs">
          4-trait counts
        </Label>
        <Select
          value={
            filters.minActive4Traits ? String(filters.minActive4Traits) : "0"
          }
          onValueChange={(val) =>
            setMinActive4Traits(val === "0" ? null : Number(val))
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select count" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>4-trait counts</SelectLabel>
              <SelectItem value="0">Any</SelectItem>
              {Array.from({ length: 2 }, (_, i) => i + 1).map((num) => (
                <SelectItem key={num} value={String(num)}>
                  {num}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
