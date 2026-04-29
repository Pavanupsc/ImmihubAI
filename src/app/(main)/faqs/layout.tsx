import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs",
  alternates: { canonical: "/faqs" },
  openGraph: { url: "/faqs", title: "FAQs | ImmiHub" },
};

export default function FaqsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

