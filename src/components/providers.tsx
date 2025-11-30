import { ReactNode } from 'react';

import { SidebarProvider } from './ui/sidebar';

export function Providers({ children }: { children: ReactNode }) {
  return <SidebarProvider>{children}</SidebarProvider>;
}
