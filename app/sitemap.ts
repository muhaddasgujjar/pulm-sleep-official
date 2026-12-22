import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PAGES = ["", "/services", "/doctors", "/approach", "/locations", "/book", "/therapy"];
const LEGAL = ["/privacy-policy", "/cookie-policy", "/terms", "/accessibility"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((r) => ({
      url: `${SITE_URL}${r}`,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : r === "/book" ? 0.9 : 0.7,
    })),
    ...LEGAL.map((r) => ({
      url: `${SITE_URL}${r}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
