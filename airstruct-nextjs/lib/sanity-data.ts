import {sanityClient, urlForImage} from "@/lib/sanity";
import type {ArticleBodyBlock, BlogPost, CaseStudy, Metric} from "@/content/types";

type SanityImageAsset = {
  asset?: unknown;
  crop?: unknown;
  hotspot?: unknown;
  url?: string;
};

type SanityAuthor = {
  name?: string;
  role?: string;
  avatar?: SanityImageAsset | null;
};

type SanityBlogPost = {
  _id: string;
  slug?: string;
  featured?: boolean;
  title?: string;
  excerpt?: string;
  category?: string;
  categoryColor?: string;
  author?: SanityAuthor | null;
  publishedAt?: string;
  readTime?: string;
  img?: SanityImageAsset | null;
  body?: ArticleBodyBlock[];
};

type SanityCaseStudy = {
  _id: string;
  slug?: string;
  client?: string;
  industry?: string;
  tag?: string;
  result?: string;
  logoText?: string;
  img?: SanityImageAsset | null;
  challenge?: string;
  solution?: string;
  results?: string[];
  metrics?: Metric[];
  testimonial?: {
    quote?: string;
    author?: string;
    role?: string;
    avatar?: SanityImageAsset | null;
  } | null;
};

type SanityService = {
  _id: string;
  icon?: string;
  title?: string;
  desc?: string;
};

type SanityStat = {
  _id: string;
  value?: string;
  suffix?: string;
  label?: string;
};

type SanityPartner = {
  _id: string;
  name?: string;
  logoUrl?: string;
};

const blogPostsQuery = `*[_type == "blogPost"] | order(featured desc, publishedAt desc, _createdAt asc) {
  _id,
  "slug": slug.current,
  featured,
  title,
  excerpt,
  category,
  categoryColor,
  author {
    name,
    role,
    avatar
  },
  publishedAt,
  readTime,
  img,
  body[] {
    type,
    content,
    items
  }
}`;

const caseStudiesQuery = `*[_type == "caseStudy"] | order(_createdAt asc) {
  _id,
  "slug": slug.current,
  client,
  industry,
  tag,
  result,
  logoText,
  img,
  challenge,
  solution,
  results,
  metrics,
  testimonial {
    quote,
    author,
    role,
    avatar
  }
}`;

const servicesQuery = `*[_type == "service"] | order(_createdAt asc) {
  _id,
  icon,
  title,
  desc
}`;

const statsQuery = `*[_type == "stat"] | order(_createdAt asc) {
  _id,
  value,
  suffix,
  label
}`;

const partnersQuery = `*[_type == "partner"] | order(_createdAt asc) {
  _id,
  name,
  logoUrl
}`;

function imageUrl(source: SanityImageAsset | null | undefined, width: number, height: number) {
  if (!source) return "";

  // The current Sanity dataset also contains legacy image objects with a direct URL
  // instead of an asset reference. Preserve those URLs instead of passing them to
  // the Sanity image builder, which requires a valid asset reference.
  if (typeof source.url === "string" && source.url.trim()) {
    return source.url;
  }

  if (!source.asset) return "";
  return urlForImage(source).width(width).height(height).fit("crop").url();
}

function formatPublishedDate(dateValue: string | undefined) {
  if (!dateValue) return "";

  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateValue));
}

function mapBlogPost(post: SanityBlogPost, index: number): BlogPost {
  return {
    id: index + 1,
    slug: post.slug ?? "",
    featured: Boolean(post.featured),
    title: post.title ?? "",
    excerpt: post.excerpt ?? "",
    category: post.category ?? "",
    categoryColor: post.categoryColor ?? "#1a2744",
    author: {
      name: post.author?.name ?? "",
      role: post.author?.role ?? "",
      avatar: imageUrl(post.author?.avatar, 80, 80),
    },
    date: formatPublishedDate(post.publishedAt),
    readTime: post.readTime ?? "",
    img: imageUrl(post.img, 1200, 600),
    body: post.body ?? [],
  };
}

function mapCaseStudy(study: SanityCaseStudy, index: number): CaseStudy {
  return {
    id: index + 1,
    slug: study.slug ?? "",
    client: study.client ?? "",
    industry: study.industry ?? "",
    tag: study.tag ?? "",
    result: study.result ?? "",
    logoText: study.logoText ?? "",
    img: imageUrl(study.img, 1200, 600),
    challenge: study.challenge ?? "",
    solution: study.solution ?? "",
    results: study.results ?? [],
    metrics: study.metrics ?? [],
    testimonial: {
      quote: study.testimonial?.quote ?? "",
      author: study.testimonial?.author ?? "",
      role: study.testimonial?.role ?? "",
      avatar: imageUrl(study.testimonial?.avatar, 80, 80),
    },
  };
}

export async function getBlogPosts() {
  const posts = await sanityClient.fetch<SanityBlogPost[]>(blogPostsQuery, {}, {next: {revalidate: 60}});
  return posts.map(mapBlogPost).filter((post) => Boolean(post.slug));
}

export async function getBlogPostBySlug(slug: string) {
  const posts = await getBlogPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function getBlogPostSlugs() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({slug: post.slug}));
}

export async function getCaseStudies() {
  const studies = await sanityClient.fetch<SanityCaseStudy[]>(caseStudiesQuery, {}, {next: {revalidate: 60}});
  return studies.map(mapCaseStudy).filter((study) => Boolean(study.slug));
}

export async function getCaseStudyBySlug(slug: string) {
  const studies = await getCaseStudies();
  return studies.find((study) => study.slug === slug) ?? null;
}

export async function getCaseStudySlugs() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({slug: study.slug}));
}

export async function getServices() {
  return sanityClient.fetch<SanityService[]>(servicesQuery, {}, {next: {revalidate: 60}});
}

export async function getStats() {
  return sanityClient.fetch<SanityStat[]>(statsQuery, {}, {next: {revalidate: 60}});
}

export async function getPartners() {
  const partners = await sanityClient.fetch<SanityPartner[]>(partnersQuery, {}, {next: {revalidate: 60}});

  return partners
    .map((partner) => ({
      id: partner._id,
      name: partner.name ?? "",
      logo: partner.logoUrl ?? "",
    }))
    .filter((partner) => Boolean(partner.name));
}