import { ReactNode } from "react";

import { SidebarProvider } from "../ui/sidebar";
import { TooltipProvider } from "../ui/tooltip";
import { FiltersProvider } from "./filters-provider";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";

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
