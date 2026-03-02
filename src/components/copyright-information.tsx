"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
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
import { LOCAL_STORAGE_KEYS } from "@/lib/constants";

export function CopyrightInformation({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(
      LOCAL_STORAGE_KEYS.COPYRIGHT_DONT_SHOW_AGAIN,
    );
    if (!dismissed) {
      setTimeout(() => setOpen(true), 0);
    }
  }, []);

  function handleDontShowAgain() {
    localStorage.setItem(LOCAL_STORAGE_KEYS.COPYRIGHT_DONT_SHOW_AGAIN, "true");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
        <div className="flex flex-col gap-4 text-justify">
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
          <Alert>
            <Info />
            <AlertDescription>
              This information can be accessed at any time by selecting the info
              icon.
            </AlertDescription>
          </Alert>
        </div>
        <DialogFooter className="mt-6">
          <DialogTrigger asChild>
            <Button variant="secondary" onClick={handleDontShowAgain}>
              {"Don't show again"}
            </Button>
          </DialogTrigger>
          <DialogTrigger asChild>
            <Button>Got it</Button>
          </DialogTrigger>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
