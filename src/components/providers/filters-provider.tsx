"use client";

import { ReactNode, createContext, useContext, useState } from "react";

import { SortDirection, SortField, Sorting } from "@/lib/types";

export type RequiredTrait = { id: number; count: number };

export interface Filters {
  requiredTraits: RequiredTrait[];
  requiredTroops: number[];
  minActive2Traits: number | null;
  minActive4Traits: number | null;
}

const FiltersContext = createContext<
  | {
      filters: Filters;
      sorting: Sorting;
      toggleTrait: (traitId: number) => void;
      setTraitCount: (traitId: number, count: number) => void;
      toggleTroop: (troopId: number) => void;
      setMinActive2Traits: (count: number | null) => void;
      setMinActive4Traits: (count: number | null) => void;
      setSortField: (field: SortField) => void;
      setSortDirection: (direction: SortDirection) => void;
      resetFilters: () => void;
    }
  | undefined
>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [requiredTraits, setRequiredTraits] = useState<RequiredTrait[]>([]);
  const [requiredTroops, setRequiredTroops] = useState<number[]>([]);

  const [minActive2Traits, setMinActive2Traits] = useState<number | null>(null);
  const [minActive4Traits, setMinActive4Traits] = useState<number | null>(null);
  const [sortField, setSortField] = useState<SortField>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const toggleTrait = (traitId: number) => {
    setRequiredTraits((prev) => {
      const exists = prev.some((trait) => trait.id === traitId);

      if (exists) {
        return prev.filter((trait) => trait.id !== traitId);
      }

      return [...prev, { id: traitId, count: 2 }];
    });
  };

  const setTraitCount = (traitId: number, count: number) => {
    setRequiredTraits((prev) =>
      prev.map((trait) => (trait.id === traitId ? { ...trait, count } : trait)),
    );
  };

  const toggleTroop = (troopId: number) => {
    setRequiredTroops((prev) =>
      prev.includes(troopId)
        ? prev.filter((id) => id !== troopId)
        : [...prev, troopId],
    );
  };

  const resetFilters = () => {
    setRequiredTraits([]);
    setRequiredTroops([]);
  };

  return (
    <FiltersContext
      value={{
        filters: {
          requiredTraits,
          requiredTroops,
          minActive2Traits,
          minActive4Traits,
        },
        sorting: { field: sortField, direction: sortDirection },
        setMinActive2Traits,
        setMinActive4Traits,
        setSortField,
        setSortDirection,
        toggleTrait,
        setTraitCount,
        toggleTroop,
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
