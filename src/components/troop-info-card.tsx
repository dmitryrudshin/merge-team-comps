import { ReactNode } from "react";

import { TroopWithTraits } from "@/types";

import { ImageBadge } from "./image-badge";
import { InfoCard } from "./ui/info-card";

export function TroopInfoCard({
  children,
  troop,
  disableOnMobile = false,
}: {
  children: ReactNode;
  troop: TroopWithTraits;
  disableOnMobile?: boolean;
}) {
  return (
    <InfoCard trigger={children} disableOnMobile={disableOnMobile}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-row items-center gap-1">
          <ImageBadge
            src={`/elixir.png`}
            alt="elixir"
            text={String(troop.elixir)}
          />
          {troop.traits?.map((trait) => (
            <ImageBadge
              key={trait.name}
              src={`/traits/color/${trait.simplifiedName}.webp`}
              alt={trait.name}
              text={trait.name}
            />
          ))}
        </div>
        <p className="font-bold">{troop.name}</p>
        <p className="text-muted-foreground text-xs">{troop.description}</p>
      </div>
    </InfoCard>
  );
}
