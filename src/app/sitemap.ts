import type { MetadataRoute } from "next";
import { events } from "@/lib/events";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const now = new Date();
  const staticRoutes = ["/", "/eventi", "/iscriviti", "/chi-siamo", "/contatti", "/privacy"].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "/" ? 1 : 0.7,
  }));
  const eventRoutes = events.map((e) => ({
    url: `${base}/eventi/${e.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...staticRoutes, ...eventRoutes];
}
