"use client";

import { Ban, Share2 } from "lucide-react";
import Image from "next/image";

import { TroopInfoCard } from "@/components/troop-info-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageBadge } from "@/components/ui/image-badge";
import { useFilters } from "@/hooks/use-filters";
import { CombinationWithRelations } from "@/types";

import { ShareCombinationDialog } from "./share-combination-dialog";
import { TraitItem } from "./trait-item";

export function CombinationCard({
  combination,
  hideShareButton = false,
}: {
  combination: CombinationWithRelations;
  hideShareButton?: boolean;
}) {
  const { filters, setBannedTroops } = useFilters();

  function handleBanTeam() {
    const troopIds =
      combination.troops?.map((troop) => troop.id.toString()) || [];
    const currentBanned = filters.bannedTroops.map((id) => id.toString());
    const newBanned = Array.from(new Set([...currentBanned, ...troopIds]));
    setBannedTroops(newBanned);
  }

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
            <div className="ml-auto flex items-center gap-1">
              <Button
                variant="ghost"
                className="size-8"
                onClick={handleBanTeam}
                tooltip="Ban this whole team (Duos)"
              >
                <Ban className="size-4" />
              </Button>

              <ShareCombinationDialog combination={combination}>
                <Button variant="ghost" className="size-8">
                  <Share2 className="size-4" />
                </Button>
              </ShareCombinationDialog>
            </div>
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
              {troop.imageUrl ? (
                <Image
                  src={troop.imageUrl}
                  width={100}
                  height={150}
                  alt={troop.name}
                  className="h-auto w-full object-contain"
                />
              ) : (
                <div>No Image</div>
              )}
            </div>
          </TroopInfoCard>
        );
      })}
    </div>
  );
}

function Traits({ combination }: { combination: CombinationWithRelations }) {
  const weights = [
    { value: 4, max: 4 },
    { value: 2, max: 2 },
    { value: 3, max: 4 },
    { value: 2, max: 4 },
    { value: 1, max: 4 },
    { value: 1, max: 2 },
    { value: 0, max: 4 },
    { value: 0, max: 2 },
  ];

  const traits = (combination.traits ? [...combination.traits] : []).sort(
    (a, b) => {
      const indexA = weights.findIndex(
        (weight) => weight.value === a.traitCount && weight.max === a.maxCount,
      );

      const indexB = weights.findIndex(
        (weight) => weight.value === b.traitCount && weight.max === b.maxCount,
      );

      const rankA = indexA === -1 ? Infinity : indexA;
      const rankB = indexB === -1 ? Infinity : indexB;

      return rankA - rankB;
    },
  );

  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-1.5">
      {traits.map((trait) => (
        <TraitItem key={trait.simplifiedName} trait={trait} />
      ))}
    </div>
  );
}
