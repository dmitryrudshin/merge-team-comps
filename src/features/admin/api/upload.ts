"use server";

import { checkAuth } from "./auth";

export async function uploadImage(formData: FormData): Promise<string | null> {
  await checkAuth();

  const file = formData.get("file") as File;
  if (!file) {
    return null;
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const base64 = buffer.toString("base64");
  const dataUrl = `data:${file.type};base64,${base64}`;

  return dataUrl;
}
