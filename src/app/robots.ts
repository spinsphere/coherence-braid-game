import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: "https://coherence-braid.spinsphere.xyz/sitemap.xml",
    host: "https://coherence-braid.spinsphere.xyz",
  };
}
