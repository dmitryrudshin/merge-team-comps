"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/db";
import {
  combinations,
  traitsToCombinations,
  troopsToCombinations,
} from "@/db/schema/tables";
import { generateAndSaveCombinations } from "@/features/combinations";

import { checkAuth } from "./auth";

export async function generateCombinations() {
  await checkAuth();

  await db.delete(traitsToCombinations);
  await db.delete(troopsToCombinations);
  await db.delete(combinations);

  const dbTroops = await db.query.troops.findMany({
    with: {
      traitsToTroops: true,
    },
  });

  const troopToTraitMap: Record<number, number[]> = {};
  dbTroops.forEach((troop) => {
    troopToTraitMap[troop.id] = troop.traitsToTroops.map((t) => t.traitId);
  });

  await generateAndSaveCombinations(dbTroops, troopToTraitMap);

  revalidatePath("/admin");
  revalidatePath("/");
}
