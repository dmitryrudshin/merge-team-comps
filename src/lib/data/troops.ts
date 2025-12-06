"use server";

import "dotenv/config";

import { db } from "@/db/schema";
import { TroopWithTraits } from "@/lib/types";

export async function getTroops(): Promise<TroopWithTraits[]> {
  const data = await db.query.troops.findMany({
    with: {
      traitsToTroops: {
        with: {
          trait: true,
        },
      },
    },
  });

  return data.map((troop) => ({
    ...troop,
    traits: troop.traitsToTroops.map((pivot) => pivot.trait),
  }));
}
