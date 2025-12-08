import { TroopWithTraits } from "@/types";

import { ImageBadge } from "./image-badge";

export function TroopTooltip(troop: TroopWithTraits) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-row items-center gap-1">
        <ImageBadge
          src={`/elixir.png`}
          alt="elixir"
          text={String(troop.elixir)}
        />
        {troop.traits?.map((trait) => {
          return (
            <ImageBadge
              key={trait.name}
              src={`/traits/color/${trait.simplifiedName}.webp`}
              alt={trait.name}
              text={trait.name}
            />
          );
        })}
      </div>
      <p className="font-bold">{troop.name}</p>
      <p className="text-muted-foreground text-xs">{troop.description}</p>
    </div>
  );
}
