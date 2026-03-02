import { Copy, Download, Swords } from "lucide-react";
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
  async function copyImageToClipboard(elementId: string) {
    try {
      const blob = await getShareImage(elementId);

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

  async function downloadImage(elementId: string, combinationId: number) {
    try {
      const blob = await getShareImage(elementId);

      if (!blob) {
        toast.error("Failed to generate image.");
        return;
      }

      const defaultFilename = `merge-team-comps-id-${combinationId}.png`;

      if ("showSaveFilePicker" in window) {
        try {
          const fileHandle = await window.showSaveFilePicker({
            suggestedName: defaultFilename,
            types: [
              {
                description: "PNG Image",
                accept: { "image/png": [".png"] },
              },
            ],
          });

          const writableStream = await fileHandle.createWritable();
          await writableStream.write(blob);
          await writableStream.close();

          toast.success("Image saved successfully!");
          return;
        } catch (error) {
          if ((error as Error).name === "AbortError") {
            return;
          }

          toast.error("Failed to save image.");
        }
      }

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = defaultFilename;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);

      toast.success("Image downloaded successfully!");
    } catch {
      toast.error("An error occurred while saving the image.");
    }
  }

  async function getShareImage(elementId: string) {
    const element = document.getElementById(elementId);

    if (!element) {
      return;
    }

    try {
      const blob = await domToBlob(element, {
        scale: 4,
        features: {},
      });

      return blob;
    } catch {
      toast.error("Failed to create image.");
      return;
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
          <DialogTitle>Share Comp</DialogTitle>
          <DialogDescription>
            Choose how you want to share selected comp.
          </DialogDescription>
        </DialogHeader>

        <div className="border-2 border-dashed">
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
        </div>

        <DialogFooter>
          <DialogTrigger asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogTrigger>
          <DialogTrigger asChild>
            <Button
              onClick={() => copyImageToClipboard("capture-combination-image")}
              autoFocus
            >
              <Copy className="size-3" />
              Copy to clipboard
            </Button>
          </DialogTrigger>
          <DialogTrigger asChild>
            <Button
              onClick={() =>
                downloadImage("capture-combination-image", combination.id)
              }
              autoFocus
            >
              <Download className="size-3" />
              Download image
            </Button>
          </DialogTrigger>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
