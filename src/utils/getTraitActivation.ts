import { TraitActivation } from "@/lib/types";

export function getTraitActivation(
  count: number,
  maxCount: number,
): TraitActivation {
  if (count === maxCount) {
    return "max";
  }
  if (count === 0 || count === 1) {
    return "off";
  }
  return "active";
}
