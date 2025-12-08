import Image from "next/image";

import { Trait, TraitActivation } from "@/types";
import { getTraitActivation } from "@/utils/getTraitActivation";

import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

export function TraitItem({
  trait,
}: {
  trait: Trait & { traitCount: number };
}) {
  const activation: TraitActivation = getTraitActivation(
    trait.traitCount,
    trait.maxCount,
  ).activation;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex w-8 flex-col items-center">
          <div
            className={`flex size-8 items-center justify-center rounded-full border border-black ${
              activation === "max" ? "" : "bg-black/50 dark:bg-black/40"
            }`}
            style={{
              backgroundColor: activation === "max" ? `${trait.color}` : "",
            }}
          >
            <Image
              src={`/traits/${activation === "max" ? "white" : "color"}/${trait.simplifiedName}.webp`}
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
        <p className="font-semibold">{trait.name}</p>
      </TooltipContent>
    </Tooltip>
  );
}
