import { TraitActivation } from "@/types";

export function getTraitActivation(
  count: number,
  maxCount: number,
): { activation: TraitActivation; weight: number } {
  if (count === maxCount) {
    return { activation: "max", weight: 2 };
  }
  if (count === 0 || count === 1) {
    return { activation: "off", weight: 0 };
  }
  return { activation: "active", weight: 1 };
}
