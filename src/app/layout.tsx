import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import Script from "next/script";
import { Toaster } from "sonner";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { env } from "@/config/env";
import { Providers } from "@/providers/providers";

import "./globals.css";

export const dynamic = "force-dynamic";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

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
  applicationName: "Merge Team Comps",
  description:
    "Discover the best Merge Tactics team comps. Browse our database for top meta builds, trait synergies, and Ruler strategies to dominate.",
  keywords: [
    "Clash Royale",
    "Merge Tactics",
    "Team Comps",
    "Merge Tactics Builds",
    "Merge Tactics Team Comps",
    "Merge Tactics New Season",
    "Merge Tactics Meta",
    "Merge Tactics Tier List",
    "Best Synergies Merge Tactics",
    "Spirit Empress Builds",
    "Spirit Empress Comps",
    "Elixir Loong Builds",
    "Elixir Loong Comps",
    "Merge Tactics Sage",
  ],
  metadataBase: new URL("https://merge-team-comps.michalges.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const ANALYTICS_SCRIPT_SRC = env.NEXT_PUBLIC_ANALYTICS_SCRIPT_SRC;
  const ANALYTICS_WEBSITE_ID = env.NEXT_PUBLIC_ANALYTICS_WEBSITE_ID;

  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background antialiased`}
      >
        {ANALYTICS_SCRIPT_SRC && ANALYTICS_WEBSITE_ID && (
          <Script
            defer
            src={ANALYTICS_SCRIPT_SRC}
            data-website-id={ANALYTICS_WEBSITE_ID}
          />
        )}
        <Providers>
          <div className="flex h-svh w-full flex-col">
            <Navbar />
            {children}
            <Footer />
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
