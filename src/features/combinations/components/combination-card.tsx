import { Share2 } from "lucide-react";
import Image from "next/image";

import { TroopInfoCard } from "@/components/troop-info-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageBadge } from "@/components/ui/image-badge";
import { CombinationWithRelations } from "@/types";
import { getTraitActivation } from "@/utils/getTraitsActivation";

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
        <div className="flex w-full items-start gap-x-2">
          <Badge className="font-semibold" tooltip="Team Comp ID">
            ID {combination.id}
          </Badge>

          <ImageBadge
            src={`/elixir.png`}
            alt="elixir"
            text={combination.elixir}
            tooltip="Average elixir cost"
          />

          {!hideShareButton && (
            <ShareCombinationDialog combination={combination}>
              <Button variant="ghost" className="ml-auto size-8">
                <Share2 />
              </Button>
            </ShareCombinationDialog>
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
          <TroopInfoCard key={troop.simplifiedName} troop={troop} asChild>
            <div className="shrink basis-16">
              <Image
                src={`/troops/${troop.simplifiedName}.png`}
                width={100}
                height={150}
                alt={troop.name}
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
      const aWeight = getTraitActivation(a.traitCount, a.maxCount).value;
      const bWeight = getTraitActivation(b.traitCount, b.maxCount).value;
      return bWeight !== aWeight ? bWeight - aWeight : b.maxCount - a.maxCount;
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
