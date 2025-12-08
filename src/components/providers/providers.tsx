import { ReactNode } from "react";

import { SidebarProvider } from "../ui/sidebar";
import { FiltersProvider } from "./filters-provider";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
import { TooltipProvider } from "./tooltip-provider";

export async function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
      >
        <FiltersProvider>
          <TooltipProvider>
            <SidebarProvider>{children}</SidebarProvider>
          </TooltipProvider>
        </FiltersProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
