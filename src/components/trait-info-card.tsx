import Image from "next/image";
import { ReactNode } from "react";

import { Trait } from "@/types";

import { InfoCard, InfoCardContent, InfoCardTrigger } from "./ui/info-card";

export function TraitInfoCard({
  children,
  trait,
  className,
  asChild,
}: {
  children: ReactNode;
  trait: Trait;
  className?: string;
  asChild?: boolean;
}) {
  return (
    <InfoCard>
      <InfoCardTrigger className={className} asChild={asChild}>
        {children}
      </InfoCardTrigger>
      <InfoCardContent>
        <div className="flex flex-col gap-2">
          <div className="flex flex-row items-center gap-1">
            <Image
              src={`/traits/color/${trait.simplifiedName}.webp`}
              width={64}
              height={64}
              alt={trait.name}
              className="size-6 object-contain"
            />
            <p className="font-bold">{trait.name}</p>
          </div>
          <p className="text-muted-foreground text-xs">{trait.description}</p>

          {trait.descriptionActive && (
            <p className="text-muted-foreground text-xs">
              <span>[2] </span>
              <span>{trait.descriptionActive}</span>
            </p>
          )}
          <p className="text-muted-foreground text-xs">
            <span>{trait.descriptionActive ? "[4] " : "[2] "}</span>
            <span>{trait.descriptionMaxed}</span>
          </p>
        </div>
      </InfoCardContent>
    </InfoCard>
  );
}
