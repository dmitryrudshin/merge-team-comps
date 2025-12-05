"use client";

import { ReactNode, createContext, useContext, useState } from "react";

import { Filters, SortDirection, SortField, Sorting } from "@/lib/types";

const FiltersContext = createContext<
  | {
      filters: Filters;
      sorting: Sorting;
      toggleTrait: (traitId: number) => void;
      setMinActive2Traits: (count: number | null) => void;
      setMinActive4Traits: (count: number | null) => void;
      setSortField: (field: SortField) => void;
      setSortDirection: (direction: SortDirection) => void;
      resetFilters: () => void;
    }
  | undefined
>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [requiredTraits, setRequiredTraits] = useState<number[]>([]);
  const [minActive2Traits, setMinActive2Traits] = useState<number | null>(null);
  const [minActive4Traits, setMinActive4Traits] = useState<number | null>(null);
  const [sortField, setSortField] = useState<SortField>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const toggleTrait = (traitId: number) => {
    setRequiredTraits((prev) =>
      prev.includes(traitId)
        ? prev.filter((id) => id !== traitId)
        : [...prev, traitId],
    );
  };

  const resetFilters = () => setRequiredTraits([]);

  return (
    <FiltersContext
      value={{
        filters: {
          requiredTraits,
          minActive2Traits,
          minActive4Traits,
        },
        sorting: { field: sortField, direction: sortDirection },
        setMinActive2Traits,
        setMinActive4Traits,
        setSortField,
        setSortDirection,
        toggleTrait,
        resetFilters,
      }}
    >
      {children}
    </FiltersContext>
  );
}

export function useFilters() {
  const context = useContext(FiltersContext);
  if (context === undefined) {
    throw new Error("useFilters must be used within a FiltersProvider");
  }
  return context;
}
