import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Methodology | nodeway",
  description: "How we design, deploy, and operate autonomous systems with architectural discipline.",
  alternates: {
    canonical: "/methodology",
  },
  openGraph: {
    title: "Methodology | nodeway",
    description: "How we design, deploy, and operate autonomous systems with architectural discipline.",
    url: "/methodology",
  },
  twitter: {
    card: "summary_large_image",
    title: "Methodology | nodeway",
    description: "How we design, deploy, and operate autonomous systems with architectural discipline.",
  },
};

export default function MethodologyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}