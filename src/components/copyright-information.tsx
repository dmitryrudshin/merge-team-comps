"use client";

import Link from "next/link";
import { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>{children}</DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>Copyright information</TooltipContent>
      </Tooltip>
      <DialogContent onOpenAutoFocus={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Copyright information</DialogTitle>
          <DialogDescription className="sr-only">
            {
              "Disclaimer regarding Supercell's Fan Content Policy and usage rights."
            }
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <p>
            {
              "This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan Content Policy:"
            }
            <Button variant="link" className="p-0" asChild>
              <Link href="https://www.supercell.com/fan-content-policy">
                {"www.supercell.com/fan-content-policy"}
              </Link>
            </Button>
          </p>
        </div>
        <DialogFooter className="mt-6">
          <DialogTrigger asChild>
            <Button>Got it</Button>
          </DialogTrigger>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
