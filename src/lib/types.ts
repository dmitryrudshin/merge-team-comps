import { InferSelectModel } from "drizzle-orm";

import { schema } from "@/db/schema";

export type Troop = InferSelectModel<typeof schema.troops>;
export type Trait = InferSelectModel<typeof schema.traits>;
export type Combination = InferSelectModel<typeof schema.combinations>;

export type TroopWithTraits = Troop & { traits?: Trait[] };
export type CombinationWithRelations = Combination & {
  troops?: TroopWithTraits[];
  traits?: (Trait & { traitCount: number })[];
};

export interface Pagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
export type RequiredTrait = { id: number; count: number };
export interface Filters {
  requiredTraits: RequiredTrait[];
  requiredTroops: number[];
  minActive2Traits: number | null;
  minActive4Traits: number | null;
}

export type SortField = "id" | "elixir";
export type SortDirection = "asc" | "desc";
export interface Sorting {
  field: SortField;
  direction: SortDirection;
}

export type TraitActivation = "off" | "active" | "max";
