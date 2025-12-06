import Image from "next/image";

import { CombinationWithRelations, traitActivation } from "@/lib/types";
import { getTraitActivation } from "@/utils/getTraitActivation";

export function CombinationCard({
  combination,
}: {
  combination: CombinationWithRelations;
}) {
  return (
    <div className="bg-card flex flex-row items-center gap-1 rounded-xl border p-2">
      <div className="flex flex-col items-center">
        <Image
          src={"/elixir.png"}
          width={32}
          height={32}
          alt={"elixir"}
          className="w-5"
        />
        <p className="text-muted-foreground font-semibold">
          {combination.elixir}
        </p>
      </div>
      <div className="flex w-min flex-row gap-1">
        {combination.troops?.map((troop) => {
          return (
            <div key={troop.name} className="h-18 w-15 overflow-hidden">
              <Image
                src={troop.imageUrl}
                width={100}
                height={150}
                alt={troop.name}
                className="h-full w-full -translate-y-1 scale-[1.3] object-contain"
              />
            </div>
          );
        })}
      </div>
      <div className="flex w-min flex-row gap-1">
        {combination.traits
          ?.sort((a, b) => {
            const activationWeight: Record<traitActivation, number> = {
              max: 3,
              active: 2,
              off: 1,
            };

            return (
              activationWeight[getTraitActivation(b.traitCount, b.maxCount)] -
              activationWeight[getTraitActivation(a.traitCount, a.maxCount)]
            );
          })
          .map((trait) => {
            const activation = getTraitActivation(
              trait.traitCount,
              trait.maxCount,
            );

            return (
              <div
                key={trait.name}
                className={`flex w-8 flex-col items-center`}
              >
                <div
                  className={`border-foreground flex size-8 items-center justify-center rounded-full border ${activation === "max" ? "" : "bg-foreground/40"}`}
                  style={{
                    backgroundColor:
                      activation === "max" ? `${trait.color}` : "",
                  }}
                >
                  <Image
                    src={`/traits/${trait.name}.webp`}
                    width={64}
                    height={64}
                    alt={trait.name}
                    className={`w-6 ${activation === "off" ? "grayscale" : ""} ${activation === "max" ? "contrast-1000 grayscale" : ""}`}
                  />
                </div>
                <p className="font-semibold">
                  {trait.traitCount}/{trait.maxCount}
                </p>
              </div>
            );
          })}
      </div>
    </div>
  );
}
