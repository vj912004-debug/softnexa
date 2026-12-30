import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { industries } from "@/data/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/industries",
    "/plan",
    "/demo",
    "/faq",
    ...industries.map(({ slug }) => `/industries/${slug}`),
    "/work",
    "/contact",
    ...services.map(({ slug }) => `/services/${slug}`),
    ...projects.map(({ slug }) => `/work/${slug}`),
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
