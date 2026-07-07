import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site-config";
import { getBlogPosts, getCaseStudies } from "@/lib/sanity-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blogPosts, caseStudies] = await Promise.all([getBlogPosts(), getCaseStudies()]);

  const staticRoutes = ["", "/a-propos", "/services", "/realisations", "/blog", "/contact"].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(),
  }));

  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${SITE_URL}/realisations/${study.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...blogRoutes, ...caseStudyRoutes];
}
