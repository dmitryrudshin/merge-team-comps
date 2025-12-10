import { ReactNode } from "react";

import { SidebarProvider } from "@/components/ui/sidebar";
import { FiltersProvider } from "@/contexts/filters-context";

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
          <SidebarProvider>{children}</SidebarProvider>
        </FiltersProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
