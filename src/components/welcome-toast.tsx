"use client";

import { useEffect } from "react";
import { toast } from "sonner";

import { COPYRIGHT_INFO } from "@/lib/constants";

export function WelcomeToast() {
  useEffect(() => {
    toast("Welcome to Merge Team Comps!", {
      description: COPYRIGHT_INFO,
    });
  }, []);

  return null;
}
