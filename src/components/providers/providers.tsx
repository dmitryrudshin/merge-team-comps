import { ReactNode } from "react";

import { SidebarProvider } from "../ui/sidebar";
import { FiltersProvider } from "./filters-provider";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";

export async function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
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
