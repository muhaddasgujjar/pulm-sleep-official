import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/doctors", "/approach", "/locations", "/book", "/therapy"];
  return routes.map((r) => ({
    url: `${SITE_URL}${r}`,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : r === "/book" ? 0.9 : 0.7,
  }));
}
