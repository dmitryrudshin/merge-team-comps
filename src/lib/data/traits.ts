"use server";

import "dotenv/config";

import { db } from "@/db/schema";
import { Trait } from "@/lib/types";

export async function getTraits(): Promise<Trait[]> {
  return await db.query.traits.findMany();
}
