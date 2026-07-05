import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/content/blog-posts";
import { CASE_STUDIES } from "@/content/case-studies";

const SITE_URL = "https://www.airstruct.fr"; // TODO: replace with the real production domain

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/a-propos", "/services", "/realisations", "/blog", "/contact"].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(),
  }));

  const caseStudyRoutes = CASE_STUDIES.map((study) => ({
    url: `${SITE_URL}/realisations/${study.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...blogRoutes, ...caseStudyRoutes];
}
