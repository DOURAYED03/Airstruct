import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { CategoryBadge } from "@/components/Badges";
import { BlogFilters } from "@/components/BlogFilters";
import { getBlogPosts } from "@/lib/sanity-data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights, guides et retours d'expérience sur le SEO, le marketing digital, les réseaux sociaux et l'analytics par les experts d'AirStruct Consulting.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  // {{articles.featured}} — latest or manually pinned article from CMS
  const featured = posts[0];

  if (!featured) {
    return <main />;
  }

  return (
    <main>
      {/* Featured article banner */}
      <section className="relative bg-[#1a2744] overflow-hidden" aria-labelledby="featured-post-title">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-white/[0.03]" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-[#e63946]/8" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 min-h-[480px]">
          <div className="flex flex-col justify-center py-14 pr-0 lg:pr-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-[#e63946] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                À la une
              </span>
              <CategoryBadge category={featured.category} color={featured.categoryColor} />
            </div>
            <h1 id="featured-post-title" className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-snug mb-4">
              {featured.title}
            </h1>
            <p className="text-white/55 text-sm leading-relaxed mb-6 max-w-lg">{featured.excerpt}</p>
            <div className="flex flex-wrap items-center gap-5 mb-8">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full overflow-hidden bg-[#e0e5f0]">
                  <img src={featured.author.avatar} alt={featured.author.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-white/55 text-xs">{featured.author.name}</span>
              </div>
              <span className="flex items-center gap-1.5 text-white/35 text-xs">
                <Calendar size={11} />
                {featured.date}
              </span>
              <span className="flex items-center gap-1.5 text-white/35 text-xs">
                <Clock size={11} />
                {featured.readTime} de lecture
              </span>
            </div>
            <Link
              href={`/blog/${featured.slug}`}
              className="inline-flex items-center gap-2 bg-[#e63946] text-white px-6 py-3 rounded font-bold text-sm hover:bg-[#c62837] transition-colors self-start"
            >
              Lire l&apos;article <ArrowRight size={14} />
            </Link>
          </div>
          <div className="hidden lg:block relative">
            <div className="absolute inset-0">
              <img src={featured.img} alt={featured.title} className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1a2744] via-[#1a2744]/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Main content — filtering/pagination is client-side */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogFilters posts={posts} featuredId={featured.id} />
        </div>
      </section>
    </main>
  );
}
