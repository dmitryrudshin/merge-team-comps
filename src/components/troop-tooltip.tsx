import Image from "next/image";

import { TroopWithTraits } from "@/types";

import { TooltipContent } from "./ui/tooltip";

export function TroopTooltip({ troop }: { troop: TroopWithTraits }) {
  return (
    <TooltipContent>
      <div className="flex flex-col items-center gap-1">
        <p className="font-semibold">{troop.name}</p>
        <div className="flex flex-row gap-1">
          {troop.traits?.map((trait) => {
            return (
              <Image
                key={trait.name}
                src={`/traits/color/${trait.simplifiedName}.webp`}
                width={64}
                height={64}
                alt={trait.name}
                className="size-6"
              />
            );
          })}
        </div>
      </div>
    </TooltipContent>
  );
}
