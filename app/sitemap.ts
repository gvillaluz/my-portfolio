import type { MetadataRoute } from "next";
import { publicPages } from "@/lib/discovery";
import { origin } from "@/lib/origin";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(({ path }) => ({ url: origin + path }));
}
