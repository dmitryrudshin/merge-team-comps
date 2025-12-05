"use server";

import { SQL, and, asc, count, desc, eq, exists, gte } from "drizzle-orm";
import { PgColumn } from "drizzle-orm/pg-core";

import { db } from "@/db/schema";
import { combinations, traitsToCombinations } from "@/db/schema/tables";

import { Filters, Sorting } from "../types";

export async function getCombinations(options?: {
  filters?: Filters;
  sorting?: Sorting;
  pagination?: {
    page?: number;
    pageSize?: number;
  };
}) {
  const page = options?.pagination?.page || 1;
  const pageSize = options?.pagination?.pageSize || 10;
  const offset = (page - 1) * pageSize;

  function buildOrderByClause() {
    const { field = "id", direction = "asc" } = options?.sorting || {};

    const sortableColumns: Record<string, PgColumn | undefined> = {
      elixir: combinations.elixir,
      id: combinations.id,
    };

    const column = sortableColumns[field];

    if (!column) {
      return asc(combinations.id);
    }

    return direction === "desc" ? desc(column) : asc(column);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

    if (options.filters?.requiredTraits?.length) {
      options.filters?.requiredTraits.forEach((traitId) =>
        conditions.push(hasTraitWithCount(traitId, 1)),
      );
    }

    // if (options.filters.active2TraitsCount?.length) {
    //   options.filters.active2TraitsCount.forEach((traitId) =>
    //     conditions.push(hasTraitWithCount(traitId, 2)),
    //   );
    // }

    // if (options.filters.traitsOf4?.length) {
    //   options.filters.traitsOf4.forEach((traitId) =>
    //     conditions.push(hasTraitWithCount(traitId, 4)),
    //   );
    // }

    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  const dataQuery = db.query.combinations.findMany({
    where: (table) => buildWhereClause(table),
    orderBy: buildOrderByClause(),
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
      elixir: combination.elixir,
      troops: combination.troopsToCombinations.map((troop) => ({
        id: troop.troop.id,
        name: troop.troop.name,
        elixir: troop.troop.elixir,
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
