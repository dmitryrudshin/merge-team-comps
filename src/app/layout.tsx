import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/features/sidebar";
import { Providers } from "@/providers/providers";

import "./globals.css";

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Merge Team Comps",
  description: "Database of all possible Merge Tactics team compositions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-sidebar flex h-screen antialiased`}
      >
        <Providers>
          <AppSidebar />
          <SidebarInset>
            <header className="flex h-16 shrink-0 items-center gap-2">
              <div className="flex items-center gap-2 px-4">
                <SidebarTrigger size="icon" />
                <Separator
                  orientation="vertical"
                  className="data-[orientation=vertical]:h-4"
                />
                <ModeToggle />
              </div>
            </header>
            {children}
          </SidebarInset>
        </Providers>
      </body>
    </html>
  );
}
