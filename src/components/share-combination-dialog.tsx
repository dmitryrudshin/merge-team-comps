"use client";

import { toBlob } from "html-to-image";
import Image from "next/image";
import { ReactNode, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { CombinationWithRelations } from "@/types";

import { CombinationCard } from "./combinations-list/combination-card";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

export function ShareCombinationDialog({
  combination,
  trigger,
}: {
  combination: CombinationWithRelations;
  trigger: ReactNode;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [imageBlobUrl, setImageBlobUrl] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const generateImage = async () => {
    if (!elementRef.current) {
      toast.error("Error generating image. Try again later.");
      return;
    }

    if (imageBlobUrl) {
      return;
    }

    setLoading(true);

    try {
      const blob = await toBlob(elementRef.current);

      if (!blob) {
        toast.error("Error generating image.");
        return;
      }

      const url = URL.createObjectURL(blob);
      setImageBlobUrl(url);
    } catch {
      toast.error("Error generating image. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (isDialogOpen) {
      setImageBlobUrl(null);

      timeoutId = setTimeout(() => {
        generateImage();
      }, 100);
    } else {
      if (imageBlobUrl) {
        URL.revokeObjectURL(imageBlobUrl);
        setImageBlobUrl(null);
      }
    }

    return () => {
      clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDialogOpen]);

  const handleCopyImage = async () => {
    if (!elementRef.current) {
      return;
    }
    setLoading(true);

    try {
      const blob = await toBlob(elementRef.current, {
        style: { display: "flex" },
      });

      if (!blob) {
        throw new Error("Blob creation failed");
      }

      const data = [new ClipboardItem({ [blob.type]: blob })];
      await navigator.clipboard.write(data);

      toast.success("Image copied to clipboard");
    } catch {
      toast.error("Error has occured. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share team comp</DialogTitle>
          <DialogDescription>
            Click button below to copy image to your clipboard.
          </DialogDescription>
        </DialogHeader>

        <div className="h-0 overflow-hidden">
          <div
            ref={elementRef}
            className="bg-background flex flex-col gap-4 p-6"
          >
            <h2 className="text-lg font-bold">merge-team-comps.xyz</h2>
            <CombinationCard combination={combination} hideShareButton />
          </div>
        </div>

        <div className="flex min-h-[150px] items-center justify-center rounded-lg border p-2">
          {loading ? (
            <p className="text-muted-foreground text-sm">
              Generating preview...
            </p>
          ) : imageBlobUrl ? (
            <Image
              src={imageBlobUrl}
              alt="Team Combination Preview"
              width={600}
              height={400}
              className="object-contain"
            />
          ) : (
            <p className="text-muted-foreground text-sm">Preview loading...</p>
          )}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleCopyImage} disabled={loading || !imageBlobUrl}>
            {loading ? "Copying..." : "Copy Image to Clipboard"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
