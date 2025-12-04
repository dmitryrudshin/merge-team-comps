"use server";

import "dotenv/config";

import { db } from "@/db/schema";
import { traits } from "@/db/schema/tables";
import { Trait } from "@/lib/types";

export async function getTraits(): Promise<Trait[]> {
  const data = await db.select().from(traits);
  return data;
}
