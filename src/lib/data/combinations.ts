"use server";

import { SQL, and, count, eq, exists, gte } from "drizzle-orm";

import { db } from "@/db/schema";
import { combinations, traitsToCombinations } from "@/db/schema/tables";

export type PaginationOptions = {
  page?: number;
  pageSize?: number;
};

export type FilterOptions = {
  requiredTraits?: number[];
  traitsOf2?: number[];
  traitsOf4?: number[];
};

export async function getCombinations(
  options?: FilterOptions & PaginationOptions,
) {
  const page = options?.page || 1;
  const pageSize = options?.pageSize || 10;
  const offset = (page - 1) * pageSize;

  function buildWhereClause(table: any) {
    if (options == null) {
      return undefined;
    }

    const conditions: SQL<unknown>[] = [];

    const hasTraitWithCount = (traitId: number, minCount: number) => {
      return exists(
        db
          .select()
          .from(traitsToCombinations)
          .where(
            and(
              eq(traitsToCombinations.combinationId, table.id),
              eq(traitsToCombinations.traitId, traitId),
              gte(traitsToCombinations.traitCount, minCount),
            ),
          ),
      );
    };

    if (options.requiredTraits?.length) {
      options.requiredTraits.forEach((traitId) =>
        conditions.push(hasTraitWithCount(traitId, 1)),
      );
    }

    if (options.traitsOf2?.length) {
      options.traitsOf2.forEach((traitId) =>
        conditions.push(hasTraitWithCount(traitId, 2)),
      );
    }

    if (options.traitsOf4?.length) {
      options.traitsOf4.forEach((traitId) =>
        conditions.push(hasTraitWithCount(traitId, 4)),
      );
    }

    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  const dataQuery = db.query.combinations.findMany({
    where: (table) => buildWhereClause(table),
    limit: pageSize,
    offset: offset,
    with: {
      troopsToCombinations: {
        columns: {},
        with: {
          troop: {
            with: {
              traitsToTroops: {
                columns: {},
                with: { trait: true },
              },
            },
          },
        },
      },
      traitsToCombinations: {
        with: { trait: true },
      },
    },
  });

  const countQuery = db
    .select({ value: count() })
    .from(combinations)
    .where(buildWhereClause(combinations));

  const [data, totalResult] = await Promise.all([dataQuery, countQuery]);

  const totalItems = totalResult[0].value;
  const totalPages = Math.ceil(totalItems / pageSize);

  const formattedData = data.map((combination) => {
    return {
      id: combination.id,
      troops: combination.troopsToCombinations.map((troop) => ({
        id: troop.troop.id,
        name: troop.troop.name,
        traits: troop.troop.traitsToTroops.map((trait) => trait.trait),
      })),
      traits: combination.traitsToCombinations.map((trait) => ({
        id: trait.trait.id,
        name: trait.trait.name,
        traitCount: trait.traitCount,
      })),
    };
  });

  return {
    data: formattedData,
    meta: {
      page,
      pageSize,
      totalItems,
      totalPages,
    },
  };
}
