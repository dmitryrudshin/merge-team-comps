"use client";

import { Info, Swords } from "lucide-react";
import Link from "next/link";

import { CopyrightInformation } from "./copyright-information";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";

export function Navbar() {
  return (
    <nav className="bg-background/80 sticky top-0 flex w-full items-center gap-2 border-b px-2 py-4 backdrop-blur-sm">
      <Link
        href="/"
        className="flex items-center gap-2 font-semibold tracking-tighter"
      >
        <div className="bg-primary flex aspect-square size-8 items-center justify-center rounded-lg">
          <Swords className="text-primary-foreground size-4" />
        </div>
        <h1>Merge Team Comps</h1>
      </Link>
      <div className="flex flex-1 items-center justify-end gap-2">
        <CopyrightInformation>
          <Button variant="ghost" size="icon">
            <Info />
          </Button>
        </CopyrightInformation>
        <ModeToggle />
      </div>
    </nav>
  );
}
