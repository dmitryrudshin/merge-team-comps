import { Copy, Swords } from "lucide-react";
import { domToBlob } from "modern-screenshot";
import { ReactNode } from "react";
import { toast } from "sonner";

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
        <TooltipContent>Share / copy</TooltipContent>
      </Tooltip>
      <DialogContent className="mx-auto w-[calc(100%-2rem)] rounded-lg">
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
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2">
            <div className="bg-primary flex aspect-square size-8 items-center justify-center rounded-lg">
              <Swords className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="truncate text-sm font-semibold tracking-tighter">
                Merge Team Comps
              </span>
              <span className="truncate text-[0.5rem] font-medium">
                {window.location.hostname}
              </span>
            </div>
          </div>
          <div style={{ zoom: 0.6 }}>
            <CombinationCard combination={combination} hideShareButton />
          </div>
        </div>

        <DialogFooter>
          <DialogTrigger asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogTrigger>
          <DialogTrigger asChild>
            <Button
              onClick={() => copyDivToClipboard("capture-combination-image")}
              autoFocus
            >
              <Copy className="size-3" />
              Copy to clipboard
            </Button>
          </DialogTrigger>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
