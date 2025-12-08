import Image from "next/image";

import { CombinationWithRelations } from "@/types";
import { getTraitActivation } from "@/utils/getTraitActivation";

import { TroopTooltip } from "../troop-tooltip";
import { Badge } from "../ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { TraitItem } from "./trait-item";

export function CombinationCard({
  combination,
}: {
  combination: CombinationWithRelations;
}) {
  return (
    <div className="bg-card flex flex-col gap-1 rounded-xl border p-2">
      <div className="flex flex-col items-center gap-2">
        <div className="flex w-full items-center space-x-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge className="font-semibold">ID {combination.id}</Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-semibold">Database ID</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Badge className="flex items-center gap-1">
                <Image
                  src={"/elixir.png"}
                  width={32}
                  height={32}
                  alt={"elixir"}
                  className="size-3 object-contain drop-shadow-sm drop-shadow-white/25"
                />
                <span>{combination.elixir}</span>
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-semibold">Average elixir</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <Troops combination={combination} />
        <Traits combination={combination} />
      </div>
    </div>
  );
}
function Troops({ combination }: { combination: CombinationWithRelations }) {
  return (
    <div className="flex w-full flex-row gap-1 sm:w-4/6 xl:w-5/6">
      {combination.troops?.map((troop) => {
        return (
          <Tooltip key={troop.simplifiedName}>
            <TooltipTrigger asChild>
              <div className="min-w-0 flex-1">
                <Image
                  src={`/troops/${troop.simplifiedName}.png`}
                  width={200}
                  height={250}
                  alt={troop.name}
                  className="h-auto w-full object-contain"
                />
              </div>
            </TooltipTrigger>
            <TroopTooltip troop={troop} />
          </Tooltip>
        );
      })}
    </div>
  );
}

function Traits({ combination }: { combination: CombinationWithRelations }) {
  const traits =
    combination.traits?.sort((a, b) => {
      return (
        getTraitActivation(b.traitCount, b.maxCount).weight -
        getTraitActivation(a.traitCount, a.maxCount).weight
      );
    }) || [];

  return (
    <div className="flex w-[60%] flex-wrap items-center justify-center gap-2 sm:w-full">
      {traits.map((trait) => (
        <TraitItem key={trait.simplifiedName} trait={trait} />
      ))}
    </div>
  );
}
