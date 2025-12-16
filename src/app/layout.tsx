import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Toaster } from "sonner";

import { Header } from "@/components/header";
import { SidebarInset } from "@/components/ui/sidebar";
import { WelcomeToast } from "@/components/welcome-toast";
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
        <Script
          defer
          src="https://analytics.michalges.tech/script.js"
          data-website-id="1b7a4583-6bca-4da5-b119-550b37a8fe7c"
        />
        <Providers>
          <AppSidebar />
          <SidebarInset>
            <Header />
            {children}
          </SidebarInset>
          <Toaster closeButton />
          <WelcomeToast />
        </Providers>
      </body>
    </html>
  );
}
