"use client";

import { Copy, Swords } from "lucide-react";
import { domToBlob } from "modern-screenshot";
import { ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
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
import { CombinationWithRelations } from "@/types";

import { CombinationCard } from "./combination-card";

export function ShareCombinationDialog({
  combination,
  children,
}: {
  combination: CombinationWithRelations;
  children: ReactNode;
}) {
  async function copyDivToClipboard(elementId: string) {
    const element = document.getElementById(elementId);

    if (!element) {
      return;
    }

    try {
      const blob = await domToBlob(element, {
        scale: 4,
        features: {},
      });

      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
        toast.success("Image copied to clipboard successfully!");
      } else {
        toast.error("Failed to copy image to clipboard.");
      }
    } catch {
      toast.error("Failed to copy image to clipboard.");
    }
  }

  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>{children}</DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>
          <p className="font-semibold">Share / copy</p>
        </TooltipContent>
      </Tooltip>
      <DialogContent className="w-[calc(100%-2rem)] rounded-lg">
        <DialogHeader>
          <DialogTitle>Share Combination</DialogTitle>
          <DialogDescription>
            Click button below to copy image to your clipboard!
          </DialogDescription>
        </DialogHeader>

        <div
          id="capture-combination-image"
          className="bg-background flex flex-col gap-4 p-6"
        >
          <div className="flex flex-row items-center gap-2 rounded-lg">
            <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
              <Swords className="text-foreground size-4" />
            </div>
            <div className="flex flex-col">
              <span className="truncate text-sm font-semibold">
                Merge Team Comps
              </span>
              <span className="truncate text-xs font-medium">
                {window.location.hostname}
              </span>
            </div>
          </div>
          <CombinationCard combination={combination} hideShareButton />
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              onClick={() => copyDivToClipboard("capture-combination-image")}
            >
              <Copy className="size-4" />
              Copy image to clipboard
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
