"use client";

import { ReactNode, createContext, useContext, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const TooltipContext = createContext<
  | {
      showTooltip: (content: ReactNode, event: React.MouseEvent) => void;
      hideTooltip: () => void;
      moveTooltip: (event: React.MouseEvent) => void;
    }
  | undefined
>(undefined);

export function TooltipProvider({ children }: { children: ReactNode }) {
  const [isVisible, setIsVisible] = useState(false);
  const [content, setContent] = useState<ReactNode | null>(null);
  const [initialPos, setInitialPos] = useState({ x: 0, y: 0 });

  const tooltipRef = useRef<HTMLDivElement>(null);

  const getSafePosition = (x: number, y: number) => {
    let newX = x + 15;
    let newY = y + 15;

    if (tooltipRef.current) {
      const rect = tooltipRef.current.getBoundingClientRect();

      if (newX + rect.width > window.innerWidth) {
        newX = x - rect.width - 10;
      }

      if (newY + rect.height > window.innerHeight) {
        newY = y - rect.height - 10;
      }
    }

    return { x: newX, y: newY };
  };

  function updatePosition(x: number, y: number) {
    if (tooltipRef.current) {
      const safe = getSafePosition(x, y);
      tooltipRef.current.style.left = `${safe.x}px`;
      tooltipRef.current.style.top = `${safe.y}px`;
    }
  }

  function showTooltip(content: ReactNode, event: React.MouseEvent) {
    const { clientX, clientY } = event;

    setContent(content);
    setInitialPos({ x: clientX, y: clientY });
    setIsVisible(true);

    requestAnimationFrame(() => {
      updatePosition(clientX, clientY);
    });
  }

  function hideTooltip() {
    setIsVisible(false);
  }

  function moveTooltip(event: React.MouseEvent) {
    if (isVisible) {
      updatePosition(event.clientX, event.clientY);
    }
  }

  return (
    <TooltipContext value={{ showTooltip, hideTooltip, moveTooltip }}>
      {children}

      {isVisible && (
        <div
          ref={tooltipRef}
          style={{
            left: initialPos.x,
            top: initialPos.y,
          }}
          className={cn(
            "pointer-events-none fixed z-999 w-max max-w-xs",
            "transition-none",
          )}
        >
          <div
            className={cn(
              "bg-popover text-popover-foreground rounded-md border px-4 py-3 shadow-md",
              "text-sm",
              "animate-in fade-in-0 zoom-in-95",
            )}
          >
            {content}
          </div>
        </div>
      )}
    </TooltipContext>
  );
}

export function useTooltipContext() {
  const context = useContext(TooltipContext);
  if (context === undefined) {
    throw new Error("useTooltipContext must be used within a TooltipProvider");
  }
  return context;
}
