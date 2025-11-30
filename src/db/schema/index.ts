import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";

import {
  combinationsRelations,
  traitsRelations,
  traitsToCombinationsRelations,
  traitsToTroopsRelations,
  troopsRelations,
  troopsToCombinationsRelations,
} from "./relations";
import {
  combinations,
  traits,
  traitsToCombinations,
  traitsToTroops,
  troops,
  troopsToCombinations,
} from "./tables";

export const schema = {
  traits,
  troops,
  combinations,

  traitsToTroops,
  troopsToCombinations,
  traitsToCombinations,

  traitsRelations,
  troopsRelations,
  combinationsRelations,

  traitsToTroopsRelations,
  troopsToCombinationsRelations,
  traitsToCombinationsRelations,
};

export const db = drizzle(process.env.DATABASE_URL!, { schema });
