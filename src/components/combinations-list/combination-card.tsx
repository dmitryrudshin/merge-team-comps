import Image from "next/image";

import { CombinationWithRelations, Trait, TraitActivation } from "@/lib/types";
import { getTraitActivation } from "@/utils/getTraitActivation";

import { Badge } from "../ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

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
              <Badge className="font-semibold">ID: {combination.id}</Badge>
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
    <div className="flex flex-row gap-1">
      {combination.troops?.map((troop) => {
        return (
          <Tooltip key={troop.name}>
            <TooltipTrigger asChild>
              <div className="w-11 sm:w-16">
                <Image
                  src={`/troops/${troop.name.toLowerCase().replace(/\./g, "").trim().replace(/\s+/g, "_")}.png`}
                  width={100}
                  height={150}
                  alt={troop.name}
                  className="w-full"
                />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <div className="flex flex-col items-center gap-1">
                <p className="font-semibold">{troop.name}</p>
                <div className="flex flex-row gap-1">
                  {troop.traits?.map((trait) => {
                    return (
                      <Image
                        key={trait.name}
                        src={`/traits/color/${trait.name}.webp`}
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
          </Tooltip>
        );
      })}
    </div>
  );
}

function Traits({ combination }: { combination: CombinationWithRelations }) {
  const sortedTraits =
    combination.traits?.sort((a, b) => {
      const activationWeight: Record<TraitActivation, number> = {
        max: 3,
        active: 2,
        off: 1,
      };
      return (
        activationWeight[getTraitActivation(b.traitCount, b.maxCount)] -
        activationWeight[getTraitActivation(a.traitCount, a.maxCount)]
      );
    }) || [];

  const shouldSplit = sortedTraits.length >= 8;

  const midPoint = Math.ceil(sortedTraits.length / 2);
  const firstHalf = sortedTraits.slice(0, midPoint);
  const secondHalf = sortedTraits.slice(midPoint);

  return (
    <>
      <div
        className={`flex-row gap-2 ${shouldSplit ? "hidden sm:flex" : "flex"}`}
      >
        {sortedTraits.map((trait) => (
          <TraitItem key={trait.name} trait={trait} />
        ))}
      </div>

      {shouldSplit && (
        <div className="flex flex-col gap-y-4 sm:hidden">
          <div className="flex flex-row justify-center gap-2">
            {firstHalf.map((trait) => (
              <TraitItem key={trait.name} trait={trait} />
            ))}
          </div>

          <div className="flex flex-row justify-center gap-2">
            {secondHalf.map((trait) => (
              <TraitItem key={trait.name} trait={trait} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function TraitItem({ trait }: { trait: Trait & { traitCount: number } }) {
  const activation = getTraitActivation(trait.traitCount, trait.maxCount);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex w-8 flex-col items-center">
          <div
            className={`flex size-8 items-center justify-center rounded-full border border-black ${
              activation === "max" ? "" : "bg-black/50 dark:bg-black/40"
            }`}
            style={{
              backgroundColor:
                activation === "max"
                  ? `oklch(from ${trait.color} l calc(c + 0.05) h)`
                  : "",
            }}
          >
            <Image
              src={`/traits/${activation === "max" ? "white" : "color"}/${trait.name}.webp`}
              width={64}
              height={64}
              alt={trait.name}
              className={`w-6 ${activation === "off" ? "grayscale" : ""} ${
                activation === "max"
                  ? "drop-shadow-sm drop-shadow-black/50"
                  : ""
              }`}
            />
          </div>
          <p
            className={`-mt-2 ml-8 rounded-full bg-black px-1.5 py-0.5 text-[0.6rem] font-bold ${
              activation === "off" ? "text-muted-foreground" : ""
            }`}
          >
            <span
              className={`dark ${
                activation === "off" ? "text-foreground" : "text-green-500"
              }`}
            >
              {trait.traitCount}
            </span>
            <span
              className={`dark ${
                activation === "max" ? "text-green-500" : "text-foreground"
              }`}
            >
              /{trait.maxCount}
            </span>
          </p>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p className="font-semibold">
          {trait.name.charAt(0).toUpperCase() + trait.name.slice(1)}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
