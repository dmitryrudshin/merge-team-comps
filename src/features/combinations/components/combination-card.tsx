import { Share2 } from "lucide-react";
import Image from "next/image";

import { ImageBadge } from "@/components/image-badge";
import { TroopInfoCard } from "@/components/troop-info-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CombinationWithRelations } from "@/types";
import { getTraitActivation } from "@/utils/getTraitActivation";

import { ShareCombinationDialog } from "./share-combination-dialog";
import { TraitItem } from "./trait-item";

export function CombinationCard({
  combination,
  hideShareButton = false,
}: {
  combination: CombinationWithRelations;
  hideShareButton?: boolean;
}) {
  return (
    <div className="content-visibility-auto bg-card flex flex-col gap-1 rounded-xl border p-2">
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
              <ImageBadge
                src={`/elixir.png`}
                alt="elixir"
                text={combination.elixir}
              />
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-semibold">Average elixir cost</p>
            </TooltipContent>
          </Tooltip>

          {!hideShareButton && (
            <Tooltip>
              <TooltipTrigger asChild>
                <ShareCombinationDialog combination={combination}>
                  <Button variant="ghost" className="ml-auto size-8">
                    <Share2 />
                  </Button>
                </ShareCombinationDialog>
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-semibold">
                  Copy combination image to clipboard
                </p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        <Troops combination={combination} />
        <Traits combination={combination} />
      </div>
    </div>
  );
}
function Troops({ combination }: { combination: CombinationWithRelations }) {
  return (
    <div className="flex w-full flex-row justify-center gap-1">
      {combination.troops?.map((troop) => {
        return (
          <TroopInfoCard key={troop.simplifiedName} troop={troop}>
            <div className="shrink basis-16">
              <Image
                src={`/troops/${troop.simplifiedName}.png`}
                width={100}
                height={150}
                alt={troop.name}
                loading="lazy"
                className="h-auto w-full object-contain"
              />
            </div>
          </TroopInfoCard>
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
    <div className="flex w-full flex-wrap items-center justify-center gap-2">
      {traits.map((trait) => (
        <TraitItem key={trait.simplifiedName} trait={trait} />
      ))}
    </div>
  );
}
