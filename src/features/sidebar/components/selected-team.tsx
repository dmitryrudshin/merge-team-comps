"use client";

import { CircleQuestionMark, X } from "lucide-react";
import Image from "next/image";

import { TroopInfoCard } from "@/components/troop-info-card";
import { Button } from "@/components/ui/button";
import {
  InfoCard,
  InfoCardContent,
  InfoCardTrigger,
} from "@/components/ui/info-card";
import { useFilters } from "@/hooks/use-filters";

export function SelectedTeam() {
  const { filters, setSelectedTeam } = useFilters();

  function deselectTeam() {
    setSelectedTeam([]);
  }

  if (filters?.selectedTeam?.length === 0) {
    return null;
  }

  return (
    <div className="bg-sidebar-accent text-muted-foreground space-y-1 rounded-md p-2 text-xs">
      <p>Selected first team for duos:</p>

      <div className="flex flex-row items-center gap-1">
        {filters.selectedTeam.map((troop) => {
          return (
            <TroopInfoCard key={troop.simplifiedName} troop={troop} asChild>
              <div className="w-6">
                <div className="w-12">
                  {troop.imageUrl ? (
                    <Image
                      src={troop.imageUrl}
                      width={100}
                      height={150}
                      alt={troop.name}
                      className="h-auto w-full object-contain shadow-xl"
                    />
                  ) : (
                    <div>No Image</div>
                  )}
                </div>
              </div>
            </TroopInfoCard>
          );
        })}
        <Button
          variant="destructive"
          size="icon"
          className="ml-auto"
          onClick={deselectTeam}
        >
          <X />
        </Button>
      </div>
      <InfoCard>
        <InfoCardTrigger asChild>
          <p className="underline">How does this work?</p>
        </InfoCardTrigger>
        <InfoCardContent>
          <p>
            {
              "Cards that are included in selected team won't be showing up in any new teams."
            }
          </p>
        </InfoCardContent>
      </InfoCard>
    </div>
  );
}
