import type { MetadataRoute } from "next";
import { getPublicProjects } from "@/data/projects";
import { OG_IMAGE, PERSON, absoluteUrl } from "@/lib/site";

// lastModified is intentionally omitted: a fake "now" date on every build
// teaches search engines to ignore it. Add real dates here if you track them.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [absoluteUrl(PERSON.image), absoluteUrl(OG_IMAGE.url)],
    },
    {
      url: absoluteUrl("/about"),
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl(PERSON.image)],
    },
    {
      url: absoluteUrl("/services"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/projects"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/contact"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/uses"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...getPublicProjects().map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      ...(p.images.length > 0
        ? { images: p.images.map((img) => absoluteUrl(img)) }
        : {}),
    })),
  ];
}
