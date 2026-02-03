import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://nodeway.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Only real, existing routes based on Navbar/Footer verification
  const routes = [
    "",
    "/solutions",
    "/methodology",
    "/engagement",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1.0 : 0.8,
  }));
}