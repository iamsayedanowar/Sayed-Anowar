import type { MetadataRoute } from "next";

import { USER } from "@/features/portfolio/data/user";

export const revalidate = false;
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: USER.website,
      lastModified: new Date().toISOString(),
    },
  ];
}
