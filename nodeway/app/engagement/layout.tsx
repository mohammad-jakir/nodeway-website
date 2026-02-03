import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Engagement Models | nodeway",
  description: "Structured collaboration models for building, deploying, and operating autonomous systems.",
  alternates: {
    canonical: "/engagement",
  },
  openGraph: {
    title: "Engagement Models | nodeway",
    description: "Structured collaboration models for building, deploying, and operating autonomous systems.",
    url: "/engagement",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engagement Models | nodeway",
    description: "Structured collaboration models for building, deploying, and operating autonomous systems.",
  },
};

export default function EngagementLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}