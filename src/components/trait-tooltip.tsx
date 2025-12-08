import { Trait } from "@/types";

export function TraitTooltip(trait: Trait) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-bold">{trait.name}</p>
      <p className="text-muted-foreground text-xs">{trait.description}</p>

      {trait.descriptionActive && (
        <p className="text-muted-foreground text-xs">
          <span>[2] </span>
          <span>{trait.descriptionActive}</span>
        </p>
      )}
      <p className="text-muted-foreground text-xs">
        <span>{trait.descriptionActive ? "[4] " : "[2] "}</span>
        <span>{trait.descriptionMaxed}</span>
      </p>
    </div>
  );
}
