import type { MetadataRoute } from "next";
import { ENCYCLOPEDIA_ARTICLES } from "@/data/encyclopedia";
import { getSiteUrl } from "@/lib/site-url";

const STATIC_ROUTES = [
  "",
  "/solar-system",
  "/deep-space",
  "/black-holes",
  "/scale",
  "/timeline",
  "/encyclopedia",
  "/missions",
  "/sources",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl()?.origin ?? "";
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/solar-system" || route === "/black-holes" ? 0.9 : 0.8,
  }));

  const articleEntries: MetadataRoute.Sitemap = ENCYCLOPEDIA_ARTICLES.map((article) => ({
    url: `${baseUrl}/encyclopedia/${article.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...articleEntries];
}
