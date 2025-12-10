import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";

import { Providers } from "@/components/providers/providers";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";

import "./globals.css";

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
        className={`${geistSans.variable} ${geistMono.variable} flex h-screen antialiased`}
      >
        <Providers>
          <AppSidebar />
          <main className="flex-1 overflow-y-auto">
            <div className="flex h-full flex-col">
              <SidebarTrigger className="fixed top-2 z-10 ml-2" />
              {children}
              <Toaster />
            </div>
          </main>
        </Providers>
      </body>
    </html>
  );
}
