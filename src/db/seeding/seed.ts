// TODO: refactor 😭
/* eslint-disable no-console */
import fs from "fs";
import path from "path";

import { db, schema } from "..";

const SEEDING_DATA_PATH = path.resolve(__dirname, "./seeding-data.json");
const COMBINATION_SIZES = [5, 6, 7];

interface InputTrait {
  name: string;
  simplifiedName: string;
  maxCount: number;
  color: string;
  description: string;
  active?: string;
  maxed: string;
}

interface InputTroop {
  name: string;
  simplifiedName: string;
  elixir: number;
  traits: string[];
  description: string;
}

interface InputData {
  traits: InputTrait[];
  troops: InputTroop[];
}

interface DbTrait {
  id: number;
  name: string;
}

interface DbTroop {
  id: number;
  name: string;
  elixir: number;
}

function fileToBase64(filePath: string): string {
  if (!fs.existsSync(filePath)) {
    console.warn(`File not found: ${filePath}`);
    return "";
  }
  const buffer = fs.readFileSync(filePath);
  const extension = path.extname(filePath).replace(".", "");
  const mimeType = extension === "webp" ? "image/webp" : "image/png";
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}

function loadSeedingData(): InputData | null {
  try {
    const fileContent = fs.readFileSync(SEEDING_DATA_PATH, "utf8");
    return JSON.parse(fileContent);
  } catch (error) {
    console.error("Failed to load seeding data:", error);
    return null;
  }
}

async function clearDatabase() {
  console.log("Clearing previous data...");
  await db.delete(schema.traitsToCombinations);
  await db.delete(schema.troopsToCombinations);
  await db.delete(schema.traitsToTroops);
  await db.delete(schema.combinations);
  await db.delete(schema.troops);
  await db.delete(schema.traits);
}

async function seedTraits(inputTraits: InputTrait[]) {
  console.log("Creating Traits...");

  const valuesToInsert = inputTraits.map((t) => {
    const colorImagePath = path.join(
      process.cwd(),
      "public/traits/color",
      `${t.simplifiedName}.webp`,
    );
    const whiteImagePath = path.join(
      process.cwd(),
      "public/traits/white",
      `${t.simplifiedName}.webp`,
    );

    return {
      name: t.name,
      simplifiedName: t.simplifiedName,
      maxCount: t.maxCount,
      color: t.color,
      description: t.description,
      descriptionActive: t.active ?? null,
      descriptionMaxed: t.maxed,
      imageUrl: fileToBase64(colorImagePath),
      whiteImageUrl: fileToBase64(whiteImagePath),
    };
  });

  const created = await db
    .insert(schema.traits)
    .values(valuesToInsert)
    .returning();

  console.log(`Created ${created.length} traits.`);
  return created;
}

async function seedTroops(inputTroops: InputTroop[]) {
  console.log("Creating Troops...");

  const valuesToInsert = inputTroops.map((troop) => {
    const troopPath = path.join(
      process.cwd(),
      "public/troops",
      `${troop.simplifiedName}.png`,
    );

    return {
      name: troop.name,
      simplifiedName: troop.simplifiedName,
      description: troop.description,
      elixir: troop.elixir,
      imageUrl: fileToBase64(troopPath),
    };
  });

  const created = await db
    .insert(schema.troops)
    .values(valuesToInsert)
    .returning();

  console.log(`Created ${created.length} troops.`);
  return created;
}

function createIdMap(entities: DbTroop[] | DbTrait[]): Record<string, number> {
  return entities.reduce(
    (acc, entity) => {
      acc[entity.name] = entity.id;
      return acc;
    },
    {} as Record<string, number>,
  );
}

async function assignTraitsWithCorrectMapping(
  inputTroops: InputTroop[],
  dbTroops: { id: number; name: string }[],
  dbTraits: (typeof schema.traits.$inferSelect)[],
) {
  console.log("Assigning Traits to Troops...");

  const traitMap = dbTraits.reduce(
    (acc, t) => {
      acc[t.simplifiedName] = t.id;
      return acc;
    },
    {} as Record<string, number>,
  );

  const troopMap = createIdMap(dbTroops);
  const traitToTroopRows: { traitId: number; troopId: number }[] = [];

  for (const troop of inputTroops) {
    const troopId = troopMap[troop.name];

    if (troopId == null) {
      console.warn(`Troop not found: ${troop.name}`);
      continue;
    }

    for (const traitSimpleName of troop.traits) {
      const traitId = traitMap[traitSimpleName];

      if (traitId == null) {
        console.warn(`Trait not found for ${troop.name}: ${traitSimpleName}`);
        continue;
      }

      traitToTroopRows.push({ traitId, troopId });
    }
  }

  if (traitToTroopRows.length > 0) {
    await db.insert(schema.traitsToTroops).values(traitToTroopRows);
    console.log(
      `Assigned ${traitToTroopRows.length} trait-to-troop relations.`,
    );
  } else {
    console.log("No relations to insert.");
  }
}

async function seedCombinations(
  dbTroops: DbTroop[],
  troopToTraitMap: Record<number, number[]>,
) {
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
    console.log(`\n--- Generating Combinations (Size: ${size}) ---`);

    const currentCombinations = getArrayCombinations(dbTroops, size);

    console.log(
      `Generated ${currentCombinations.length} combinations of size ${size}. Inserting...`,
    );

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
        .insert(schema.combinations)
        .values(combinationValues)
        .returning({ id: schema.combinations.id });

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
        await db.insert(schema.troopsToCombinations).values(troopLinksToInsert);
      }

      if (traitLinksToInsert.length > 0) {
        await db.insert(schema.traitsToCombinations).values(traitLinksToInsert);
      }
    }
    console.log(`Finished inserting size ${size}.`);
  }
}

async function main() {
  console.log("Starting Seed");

  const data = loadSeedingData();
  if (data == null) {
    return;
  }

  await clearDatabase();

  const createdTraits = await seedTraits(data.traits);
  const createdTroops = await seedTroops(data.troops);

  await assignTraitsWithCorrectMapping(
    data.troops,
    createdTroops,
    createdTraits,
  );

  const traitSimplifiedMap = createdTraits.reduce(
    (acc, t) => {
      acc[t.simplifiedName] = t.id;
      return acc;
    },
    {} as Record<string, number>,
  );

  const troopNameMap = createIdMap(createdTroops);

  const troopToTraitIds: Record<number, number[]> = {};

  data.troops.forEach((tInput) => {
    const tId = troopNameMap[tInput.name];
    if (tId) {
      const tIds = tInput.traits
        .map((simplifiedName) => traitSimplifiedMap[simplifiedName])
        .filter((id): id is number => id !== undefined);
      troopToTraitIds[tId] = tIds;
    }
  });

  await seedCombinations(createdTroops, troopToTraitIds);

  console.log("Seeding Complete.");
  process.exit(0);
}

main();
