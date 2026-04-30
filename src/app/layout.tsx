import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { RouteFeedback } from "@/components/RouteFeedback";
import { FaviconLoader } from "@/components/FaviconLoader";
import { TopProgressBar } from "@/components/TopProgressBar";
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
  metadataBase: new URL("https://immihub.ai"),
  title: {
    default: "immihub",
    template: "%s | immihub",
  },
  description: "ImmiHub — a calmer way to manage your immigration status.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://immihub.ai",
    siteName: "immihub",
    title: "immihub",
    description: "A calmer way to manage your immigration status.",
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TopProgressBar height={3} color="#4F9ED6" />
        <FaviconLoader />
        <RouteFeedback />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
