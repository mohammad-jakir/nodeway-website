// app/sitemap.ts

import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { WORKFLOWS } from "@/lib/workflows";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://nodeway.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/workflows",
    "/pricing",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1.0 : 0.8,
  }));

  // Service detail pages
  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Workflow detail pages
  const workflowRoutes: MetadataRoute.Sitemap = WORKFLOWS.map((workflow) => ({
    url: `${baseUrl}/workflows/${workflow.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workflowRoutes];
}
