import { TraitActivation } from "@/types";

export function getTraitsActivation(
  maxCount: number,
): { value: number; label: TraitActivation }[] {
  if (maxCount === 2) {
    return [
      { value: 0, label: "Banned" },
      { value: 1, label: "Inactive" },
      { value: 2, label: "Maxed" },
    ];
  }

  return [
    { value: 0, label: "Banned" },
    { value: 1, label: "Inactive" },
    { value: 2, label: "Active" },
    { value: 4, label: "Maxed" },
  ];
}

export function getTraitActivation(
  count: number,
  maxCount: number,
): { value: number; label: TraitActivation } {
  const traits = getTraitsActivation(maxCount);
  const applicableTraits = traits.filter((trait) => trait.value <= count);
  return applicableTraits[applicableTraits.length - 1] || traits[0];
}
