import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://coherence-braid.spinsphere.xyz";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/press`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
