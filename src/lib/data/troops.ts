"use server";

import "dotenv/config";

import { db } from "@/db/schema";
import { troops } from "@/db/schema/tables";
import { Troop } from "@/lib/types";

export async function getTroops(): Promise<Troop[]> {
  const data = await db.select().from(troops);
  return data;
}
