//TODO: cleanup
"use server";

import {
  SQL,
  and,
  asc,
  count,
  desc,
  eq,
  exists,
  gte,
  inArray,
  lt,
  lte,
  notExists,
  or,
  sql,
} from "drizzle-orm";
import { PgColumn } from "drizzle-orm/pg-core";

import { db } from "@/db";
import {
  combinations,
  traits,
  traitsToCombinations,
  troopsToCombinations,
} from "@/db/schema/tables";
import { Filters, Sorting } from "@/types";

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

  function whereClause() {
    if (!options) {
      return undefined;
    }
    const conditions: SQL[] = [];
    const bonusTraits = options.filters?.bonusTraits || [];

    if (options.filters?.teamSize) {
      conditions.push(eq(combinations.teamSize, options.filters.teamSize));
    }

    const maxOrbTroops = options.filters?.maxOrbTroops;
    if (maxOrbTroops !== null && maxOrbTroops !== undefined) {
      conditions.push(lte(combinations.orbTroopCount, maxOrbTroops));
    }

    const bonusCondition =
      bonusTraits.length > 0
        ? inArray(traitsToCombinations.traitId, bonusTraits)
        : sql`FALSE`;
    const effectiveCountSql = sql<number>`${traitsToCombinations.traitCount} + (CASE WHEN ${bonusCondition} THEN 1 ELSE 0 END)`;

    // Traits whose highest reached breakpoint is exactly `tier`. Breakpoints
    // are every 2 troops up to the trait's maxCount (see getTraitBreakpoints),
    // so e.g. 6 Warriors (max 4) still count as a 4-trait.
    function hasTraitsAtTier(requiredQuantity: number, tier: number) {
      const traitCountSubquery = db
        .select({ value: count() })
        .from(traitsToCombinations)
        .innerJoin(traits, eq(traits.id, traitsToCombinations.traitId))
        .where(
          and(
            eq(traitsToCombinations.combinationId, combinations.id),
            gte(effectiveCountSql, tier),
            gte(traits.maxCount, tier),
            or(lt(effectiveCountSql, tier + 2), eq(traits.maxCount, tier)),
          ),
        );

      return gte(traitCountSubquery, requiredQuantity);
    }

    if (options.filters?.requiredTroops?.length) {
      options.filters.requiredTroops.forEach((troop) =>
        conditions.push(
          exists(
            db
              .select()
              .from(troopsToCombinations)
              .where(
                and(
                  eq(troopsToCombinations.combinationId, combinations.id),
                  eq(troopsToCombinations.troopId, troop),
                ),
              ),
          ),
        ),
      );
    }

    if (options.filters?.bannedTroops?.length) {
      options.filters.bannedTroops.forEach((troop) =>
        conditions.push(
          notExists(
            db
              .select()
              .from(troopsToCombinations)
              .where(
                and(
                  eq(troopsToCombinations.combinationId, combinations.id),
                  eq(troopsToCombinations.troopId, troop),
                ),
              ),
          ),
        ),
      );
    }

    if (options.filters?.selectedTeam?.length) {
      options.filters.selectedTeam.forEach((troopId) =>
        conditions.push(
          notExists(
            db
              .select()
              .from(troopsToCombinations)
              .where(
                and(
                  eq(troopsToCombinations.combinationId, combinations.id),
                  eq(troopsToCombinations.troopId, troopId),
                ),
              ),
          ),
        ),
      );
    }

    if (options.filters?.requiredTraits?.length) {
      options.filters.requiredTraits.forEach((trait) => {
        const isBonus = bonusTraits.includes(trait.id);

        if (trait.count === 0) {
          if (isBonus) {
            conditions.push(sql`1=0`);
          } else {
            const traitExistsSubquery = db
              .select()
              .from(traitsToCombinations)
              .where(
                and(
                  eq(traitsToCombinations.combinationId, combinations.id),
                  eq(traitsToCombinations.traitId, trait.id),
                ),
              );
            conditions.push(notExists(traitExistsSubquery));
          }
          return;
        }

        const neededDbCount = isBonus ? trait.count - 1 : trait.count;
        if (neededDbCount <= 0) {
          return; // Requirement already met by bonus
        }

        const traitExistsSubquery = db
          .select()
          .from(traitsToCombinations)
          .where(
            and(
              eq(traitsToCombinations.combinationId, combinations.id),
              eq(traitsToCombinations.traitId, trait.id),
              gte(traitsToCombinations.traitCount, neededDbCount),
            ),
          );

        conditions.push(exists(traitExistsSubquery));
      });
    }

    if (options.filters?.minActive2Traits) {
      conditions.push(hasTraitsAtTier(options.filters.minActive2Traits, 2));
    }

    if (options.filters?.minActive4Traits) {
      conditions.push(hasTraitsAtTier(options.filters.minActive4Traits, 4));
    }

    if (options.filters?.minActive6Traits) {
      conditions.push(hasTraitsAtTier(options.filters.minActive6Traits, 6));
    }

    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  function orderByClause() {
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

  const idsQuery = db
    .select({ id: combinations.id })
    .from(combinations)
    .where(whereClause())
    .orderBy(orderByClause())
    .limit(pageSize)
    .offset(offset);

  const countQuery = db
    .select({ value: count() })
    .from(combinations)
    .where(whereClause());

  const [idsResult, totalResult] = await Promise.all([idsQuery, countQuery]);

  const totalItems = totalResult[0].value;
  const totalPages = Math.ceil(totalItems / pageSize);

  if (idsResult.length === 0) {
    return { data: [], meta: { page, pageSize, totalItems, totalPages } };
  }

  const targetedIds = idsResult.map((r) => r.id);

  const rawData = await db.query.combinations.findMany({
    where: inArray(combinations.id, targetedIds),
    orderBy: orderByClause(),
    with: {
      troopsToCombinations: {
        with: {
          troop: {
            with: {
              traitsToTroops: { with: { trait: true } },
            },
          },
        },
      },
      traitsToCombinations: { with: { trait: true } },
    },
  });

  const bonusTraitsIds = options?.filters?.bonusTraits || [];
  const bonusTraitsData =
    bonusTraitsIds.length > 0
      ? await db.query.traits.findMany({
          where: inArray(traits.id, bonusTraitsIds),
        })
      : [];

  const formattedData = rawData.map((combination) => {
    const bonusMap = new Map(bonusTraitsData.map((t) => [t.id, t]));

    const existingTraits = combination.traitsToCombinations.map((joinEntry) => {
      const isBonus = bonusMap.has(joinEntry.trait.id);
      if (isBonus) {
        bonusMap.delete(joinEntry.trait.id);
      }

      return {
        ...joinEntry.trait,
        traitCount: joinEntry.traitCount + (isBonus ? 1 : 0),
      };
    });

    const bonusOnlyTraits = Array.from(bonusMap.values()).map((t) => ({
      ...t,
      traitCount: 1,
    }));

    return {
      id: combination.id,
      teamSize: combination.teamSize,
      elixir: combination.elixir,
      orbTroopCount: combination.orbTroopCount,

      troops: combination.troopsToCombinations.map((joinEntry) => ({
        id: joinEntry.troop.id,
        name: joinEntry.troop.name,
        simplifiedName: joinEntry.troop.simplifiedName,
        description: joinEntry.troop.description,
        elixir: joinEntry.troop.elixir,
        orbOnly: joinEntry.troop.orbOnly,
        imageUrl: joinEntry.troop.imageUrl,
        traits: joinEntry.troop.traitsToTroops.map((trait) => trait.trait),
      })),

      traits: [...existingTraits, ...bonusOnlyTraits],
    };
  });

  return {
    data: formattedData,
    meta: { page, pageSize, totalItems, totalPages },
  };
}
