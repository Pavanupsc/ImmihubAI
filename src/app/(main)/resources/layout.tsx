import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources",
  alternates: { canonical: "/resources" },
  openGraph: { url: "/resources", title: "Resources | ImmiHub" },
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

