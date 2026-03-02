"use client";

import { ReactNode, createContext, useState } from "react";

import {
  Filters,
  RequiredTrait,
  SortDirection,
  SortableFieldKey,
  Sorting,
} from "@/types";

export const FiltersContext = createContext<
  | {
      filters: Filters;
      sorting: Sorting;

      setTeamSize: (size: number) => void;

      setSortField: (field: SortableFieldKey) => void;
      setSortDirection: (direction: SortDirection) => void;

      setMinActive2Traits: (count: number | null) => void;
      setMinActive4Traits: (count: number | null) => void;
      setBonusTraits: (traits: string[]) => void;
      toggleTrait: (traitId: number) => void;
      setTraitCount: (traitId: number, count: number) => void;
      setRequiredTroops: (troops: string[]) => void;
      setBannedTroops: (troops: string[]) => void;

      resetFilters: () => void;
      resetSorting: () => void;

      resultsCount: number | null;
      setResultsCount: (count: number | null) => void;
    }
  | undefined
>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [teamSize, setTeamSize] = useState<number>(6);
  const [sortField, setSortField] = useState<SortableFieldKey>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [minActive2Traits, setMinActive2Traits] = useState<number | null>(null);
  const [minActive4Traits, setMinActive4Traits] = useState<number | null>(null);
  const [bonusTraits, setBonusTraitsState] = useState<number[]>([]);
  const [requiredTraits, setRequiredTraits] = useState<RequiredTrait[]>([]);
  const [requiredTroops, setRequiredTroopsState] = useState<number[]>([]);
  const [bannedTroops, setBannedTroopsState] = useState<number[]>([]);
  const [resultsCount, setResultsCount] = useState<number | null>(null);

  function toggleTrait(traitId: number) {
    setRequiredTraits((prev) => {
      const exists = prev.some((trait) => trait.id === traitId);

      if (exists) {
        return prev.filter((trait) => trait.id !== traitId);
      }

      return [...prev, { id: traitId, count: 2 }];
    });
  }

  function setTraitCount(traitId: number, count: number) {
    setRequiredTraits((prev) =>
      prev.map((trait) => (trait.id === traitId ? { ...trait, count } : trait)),
    );
  }

  function setBonusTraits(traits: string[]) {
    setBonusTraitsState(traits.map(Number));
  }

  function setRequiredTroops(troops: string[]) {
    setRequiredTroopsState(troops.map(Number));
  }

  function setBannedTroops(troops: string[]) {
    setBannedTroopsState(troops.map(Number));
  }

  function resetFilters() {
    setTeamSize(6);
    setRequiredTraits([]);
    setRequiredTroopsState([]);
    setBannedTroopsState([]);
    setMinActive2Traits(null);
    setMinActive4Traits(null);
    setBonusTraitsState([]);
  }

  function resetSorting() {
    setSortField("id");
    setSortDirection("asc");
  }

  return (
    <FiltersContext
      value={{
        filters: {
          teamSize,
          bonusTraits,
          requiredTraits,
          requiredTroops,
          bannedTroops,
          minActive2Traits,
          minActive4Traits,
        },
        sorting: { field: sortField, direction: sortDirection },
        setTeamSize,
        setSortField,
        setSortDirection,
        setMinActive2Traits,
        setMinActive4Traits,
        setBonusTraits,
        toggleTrait,
        setTraitCount,
        setRequiredTroops,
        setBannedTroops,
        resetFilters,
        resetSorting,
        resultsCount,
        setResultsCount,
      }}
    >
      {children}
    </FiltersContext>
  );
}
