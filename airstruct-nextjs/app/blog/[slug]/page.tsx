import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/ArticleDetail";
import { getBlogPostBySlug, getBlogPostSlugs, getBlogPosts } from "@/lib/sanity-data";

export async function generateStaticParams() {
  return getBlogPostSlugs();
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [post.img],
      publishedTime: post.date,
      authors: [post.author.name],
    },
  };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const [post, allPosts] = await Promise.all([getBlogPostBySlug(params.slug), getBlogPosts()]);
  if (!post) notFound();

  const related = allPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);
  const fallbackRelated = related.length ? related : allPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return <ArticleDetail post={post} related={fallbackRelated} />;
}
