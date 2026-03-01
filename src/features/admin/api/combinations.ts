"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/db";
import {
  combinations,
  traitsToCombinations,
  troopsToCombinations,
} from "@/db/schema/tables";

import { checkAuth } from "./auth";

export async function generateCombinations() {
  await checkAuth();

  const COMBINATION_SIZES = [5, 6, 7];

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

  function getArrayCombinations<T>(array: T[], n: number): T[][] {
    if (n === 0) {
      return [[]];
    }
    if (array.length === 0) {
      return [];
    }
    const [first, ...rest] = array;
    const withFirst = getArrayCombinations(rest, n - 1).map((combination) => [
      first,
      ...combination,
    ]);
    const withoutFirst = getArrayCombinations(rest, n);
    return [...withFirst, ...withoutFirst];
  }

  for (const size of COMBINATION_SIZES) {
    const currentCombinations = getArrayCombinations(dbTroops, size);

    const BATCH_SIZE = 1000;

    for (let i = 0; i < currentCombinations.length; i += BATCH_SIZE) {
      const chunk = currentCombinations.slice(i, i + BATCH_SIZE);
      const combinationValues = chunk.map((combo) => {
        const avgElixir =
          combo.reduce((acc, troop) => acc + troop.elixir, 0) / size;

        return {
          elixir: avgElixir.toFixed(2),
          teamSize: size,
        };
      });

      const insertedCombinations = await db
        .insert(combinations)
        .values(combinationValues)
        .returning({ id: combinations.id });

      const troopLinksToInsert: { combinationId: number; troopId: number }[] =
        [];
      const traitLinksToInsert: {
        combinationId: number;
        traitId: number;
        traitCount: number;
      }[] = [];

      insertedCombinations.forEach((insertedRow, index) => {
        const combinationId = insertedRow.id;
        const originalTroops = chunk[index];

        originalTroops.forEach((troop) => {
          troopLinksToInsert.push({
            combinationId,
            troopId: troop.id,
          });
        });

        const traitCounts = new Map<number, number>();
        originalTroops.forEach((troop) => {
          const traits = troopToTraitMap[troop.id] || [];
          traits.forEach((tId) => {
            traitCounts.set(tId, (traitCounts.get(tId) || 0) + 1);
          });
        });

        traitCounts.forEach((count, traitId) => {
          traitLinksToInsert.push({
            combinationId,
            traitId,
            traitCount: count,
          });
        });
      });

      if (troopLinksToInsert.length > 0) {
        await db.insert(troopsToCombinations).values(troopLinksToInsert);
      }

      if (traitLinksToInsert.length > 0) {
        await db.insert(traitsToCombinations).values(traitLinksToInsert);
      }
    }
  }

  revalidatePath("/admin");
  revalidatePath("/");
}
