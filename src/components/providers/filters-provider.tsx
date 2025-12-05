"use client";

import { ReactNode, createContext, useContext, useState } from "react";

import { Filters } from "@/lib/types";

const FiltersContext = createContext<
  | {
      filters: Filters;
      toggleTrait: (traitId: number) => void;
      setMinActive2Traits: (count: number | null) => void;
      setMinActive4Traits: (count: number | null) => void;
      resetFilters: () => void;
    }
  | undefined
>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [selectedTraits, setSelectedTraits] = useState<number[]>([]);
  const [minActive2Traits, setMinActive2Traits] = useState<number | null>(null);
  const [minActive4Traits, setMinActive4Traits] = useState<number | null>(null);

  const toggleTrait = (traitId: number) => {
    setSelectedTraits((prev) =>
      prev.includes(traitId)
        ? prev.filter((id) => id !== traitId)
        : [...prev, traitId],
    );
  };

  const resetFilters = () => setSelectedTraits([]);

  return (
    <FiltersContext
      value={{
        filters: {
          requiredTraits: selectedTraits,
          minActive2Traits: minActive2Traits,
          minActive4Traits: minActive4Traits,
        },
        setMinActive2Traits,
        setMinActive4Traits,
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
