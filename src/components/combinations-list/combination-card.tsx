import Image from "next/image";

import { useTooltip } from "@/hooks/use-tooltip";
import { CombinationWithRelations } from "@/types";
import { getTraitActivation } from "@/utils/getTraitActivation";

import { ImageBadge } from "../image-badge";
import { TroopTooltip } from "../troop-tooltip";
import { Badge } from "../ui/badge";
import { TraitItem } from "./trait-item";

export function CombinationCard({
  combination,
}: {
  combination: CombinationWithRelations;
}) {
  const { getTooltipProps } = useTooltip();

  return (
    <div className="content-visibility-auto bg-card flex flex-col gap-1 rounded-xl border p-2">
      <div className="flex flex-col items-center gap-2">
        <div className="flex w-full items-center space-x-2">
          <Badge
            className="font-semibold"
            {...getTooltipProps(<span>Database ID</span>)}
          >
            ID {combination.id}
          </Badge>
          <ImageBadge
            src={`/elixir.png`}
            alt="elixir"
            text={combination.elixir}
            {...getTooltipProps(<span>Average elixir</span>)}
          />
        </div>
        <Troops combination={combination} />
        <Traits combination={combination} />
      </div>
    </div>
  );
}
function Troops({ combination }: { combination: CombinationWithRelations }) {
  const { getTooltipProps } = useTooltip();

  return (
    <div className="flex w-full flex-row justify-center gap-1">
      {combination.troops?.map((troop) => {
        return (
          <div
            key={troop.simplifiedName}
            className="w-16"
            {...getTooltipProps(<TroopTooltip {...troop} />)}
          >
            <Image
              src={`/troops/${troop.simplifiedName}.png`}
              width={100}
              height={150}
              alt={troop.name}
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </div>
        );
      })}
    </div>
  );
}

function Traits({ combination }: { combination: CombinationWithRelations }) {
  const traits = (combination.traits ? [...combination.traits] : []).sort(
    (a, b) => {
      return (
        getTraitActivation(b.traitCount, b.maxCount).weight -
        getTraitActivation(a.traitCount, a.maxCount).weight
      );
    },
  );

  return (
    <div className="flex w-[60%] flex-wrap items-center justify-center gap-2 sm:w-full">
      {traits.map((trait) => (
        <TraitItem key={trait.simplifiedName} trait={trait} />
      ))}
    </div>
  );
}
