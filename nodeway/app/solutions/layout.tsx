import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Operational Architecture | nodeway",
  description: "A holistic framework for autonomous enterprise systems. From architectural blueprint to managed execution.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Operational Architecture | nodeway",
    description: "A holistic framework for autonomous enterprise systems. From architectural blueprint to managed execution.",
    url: "/solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Operational Architecture | nodeway",
    description: "A holistic framework for autonomous enterprise systems. From architectural blueprint to managed execution.",
  },
};

export default function SolutionsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}