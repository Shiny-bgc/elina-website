import type { MetadataRoute } from "next";
import { solutions } from "../lib/solutions";
import { siteUrl } from "../lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  if (!origin) return [];
  return [
    { url: origin + "/" },
    { url: origin + "/contact" },
    ...solutions.map(s => ({ url: origin + "/solutions/" + s.slug })),
  ];
}
