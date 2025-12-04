"use client";

import { ReactNode, createContext, useContext, useState } from "react";

const FiltersContext = createContext<
  | {
      selectedTraits: number[];
      toggleTrait: (traitId: number) => void;
      resetFilters: () => void;
    }
  | undefined
>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [selectedTraits, setSelectedTraits] = useState<number[]>([]);

  const toggleTrait = (traitId: number) => {
    setSelectedTraits((prev) =>
      prev.includes(traitId)
        ? prev.filter((id) => id !== traitId)
        : [...prev, traitId],
    );
  };

  const resetFilters = () => setSelectedTraits([]);

  return (
    <FiltersContext.Provider
      value={{ selectedTraits, toggleTrait, resetFilters }}
    >
      {children}
    </FiltersContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FiltersContext);
  if (context === undefined) {
    throw new Error("useFilters must be used within a FiltersProvider");
  }
  return context;
}
