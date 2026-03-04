"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { Button } from "./ui/button";

export function Footer() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return null;
  }

  return (
    <footer className="flex items-center justify-between gap-1 border-t p-1">
      <p className="text-muted-foreground text-justify text-xs">
        <span>
          {
            "This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan Content Policy: www.supercell.com/fan-content-policy. This information is accessible at any time by clicking menu info icon."
          }
        </span>
      </p>
      <Button variant="destructive" onClick={() => setOpen(false)} size="xs">
        <X />
      </Button>
    </footer>
  );
}
