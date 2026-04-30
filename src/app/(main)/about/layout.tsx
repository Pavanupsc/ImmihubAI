import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | ImmiHub" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}

