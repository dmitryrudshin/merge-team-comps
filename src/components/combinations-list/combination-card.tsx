import Image from "next/image";

import { CombinationWithRelations } from "@/lib/types";

export function CombinationCard({
  combination,
}: {
  combination: CombinationWithRelations;
}) {
  return (
    <div className="mx-auto flex w-min flex-row items-center gap-1">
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
            <div key={troop.name} className="h-20 w-15 overflow-hidden">
              <Image
                src={troop.imageUrl}
                width={100}
                height={150}
                alt={troop.name}
                className="h-full w-full scale-[1.2] object-contain"
              />
            </div>
          );
        })}
      </div>
      <div className="flex w-min flex-row gap-1">
        {combination.traits?.map((trait) => {
          return (
            <div key={trait.name} className="w-10">
              <Image
                src={`/traits/${trait.name}.webp`}
                width={64}
                height={64}
                alt={trait.name}
                className="w-6"
              />
              {trait.traitCount}/{trait.traitCount}
            </div>
          );
        })}
      </div>
    </div>
  );
}
