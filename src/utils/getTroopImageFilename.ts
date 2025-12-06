export function getTroopImageFilename(troop: string) {
  return troop.toLowerCase().replace(/\./g, "").trim().replace(/\s+/g, "_");
}
