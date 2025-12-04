import { ReactNode } from "react";

import { SidebarProvider } from "../ui/sidebar";
import { FiltersProvider } from "./filters-context";
import { QueryProvider } from "./query-provider";

export async function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <FiltersProvider>
        <SidebarProvider>{children}</SidebarProvider>
      </FiltersProvider>
    </QueryProvider>
  );
}
