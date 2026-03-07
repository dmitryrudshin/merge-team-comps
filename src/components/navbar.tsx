"use client";

import { Info, Swords } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useIsMobile } from "@/hooks/use-mobile";

import { CopyrightInformation } from "./copyright-information";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";

export function Navbar() {
  const isMobile = useIsMobile();

  return (
    <nav className="bg-background/80 sticky top-0 z-50 flex w-full items-center gap-2 border-b px-2 py-4 backdrop-blur-sm">
      <Link
        href="/"
        className="flex items-center gap-2 font-semibold tracking-tighter"
      >
        <div className="bg-primary flex aspect-square size-8 items-center justify-center rounded-lg">
          <Swords className="text-primary-foreground size-4" />
        </div>
        <h1 className="hidden sm:block">Merge Team Comps</h1>
      </Link>
      <div className="flex flex-1 items-center justify-end gap-2">
        <CopyrightInformation>
          <Button variant="ghost" size="icon">
            <Info />
          </Button>
        </CopyrightInformation>
        <ModeToggle />
        <Button asChild variant="ghost" size={isMobile ? "icon" : "default"}>
          <Link
            href="https://github.com/michalges/merge-team-comps"
            target="_blank"
          >
            <Image
              src="/github.svg"
              alt="GitHub"
              width={16}
              height={16}
              className="size-4 dark:invert"
            />
            {!isMobile && "Star on GitHub"}
          </Link>
        </Button>
      </div>
    </nav>
  );
}
