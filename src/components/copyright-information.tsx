"use client";

import { ReactNode, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function CopyrightInformation({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false); // TODO

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>{children}</DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>Copyright information</TooltipContent>
      </Tooltip>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Copyright information</DialogTitle>
        </DialogHeader>
        <div className="space-y-2 text-justify">
          <p>
            {`This material is unofficial and is not endorsed by Supercell. For more
          information see Supercell's Fan Content Policy:
          www.supercell.com/fan-content-policy.`}
          </p>
          <p className="text-muted-foreground">
            This information can be accessed at any time by selecting the info
            icon.
          </p>
        </div>
        <DialogFooter>
          <DialogTrigger asChild>
            <Button>Got it</Button>
          </DialogTrigger>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
