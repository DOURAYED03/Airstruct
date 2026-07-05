import Link from "next/link";
import { ChevronRight, Calendar, Clock, Linkedin, Twitter, Quote, Check, AlignLeft } from "lucide-react";
import type { BlogPost } from "@/content/types";
import { CategoryBadge } from "@/components/Badges";
import { GeoBg } from "@/components/GeoBg";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterWidget } from "@/components/NewsletterWidget";

export function ArticleDetail({ post, related }: { post: BlogPost; related: BlogPost[] }) {
  return (
    <main>
      {/* Breadcrumb */}
      <div className="bg-[#f8f9fc] border-b border-[#1a2744]/8 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-[#1a2744]/45">
          <Link href="/blog" className="hover:text-[#e63946] transition-colors">
            Blog
          </Link>
          <ChevronRight size={11} />
          <span>{post.category}</span>
          <ChevronRight size={11} />
          <span className="text-[#1a2744]/70 font-medium truncate max-w-[200px]">{post.title}</span>
        </div>
      </div>

      {/* Article hero */}
      <section className="bg-[#f8f9fc] pt-12 pb-8 relative overflow-hidden" aria-labelledby="article-title">
        <GeoBg density="light" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-5">
            <CategoryBadge category={post.category} color={post.categoryColor} />
          </div>
          <h1 id="article-title" className="text-3xl md:text-4xl lg:text-5xl font-black text-[#1a2744] leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 mb-8">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#e63946]/20 bg-[#e0e5f0]">
                <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-[#1a2744] text-sm font-semibold leading-none">{post.author.name}</p>
                <p className="text-[#1a2744]/45 text-xs mt-0.5">{post.author.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#1a2744]/40">
              <span className="flex items-center gap-1.5">
                <Calendar size={12} />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={12} />
                {post.readTime} de lecture
              </span>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-[#1a2744]/35 text-xs hidden sm:block">Partager :</span>
              <a
                href={`https://linkedin.com/shareArticle?url=${encodeURIComponent(post.slug)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center bg-[#1a2744]/6 rounded-lg hover:bg-[#0077b5] hover:text-white text-[#1a2744]/55 transition-all"
                aria-label="Partager sur LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center bg-[#1a2744]/6 rounded-lg hover:bg-[#1a2744] hover:text-white text-[#1a2744]/55 transition-all"
                aria-label="Partager sur X (Twitter)"
              >
                <Twitter size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 mb-12">
        <div className="rounded-2xl overflow-hidden aspect-video bg-[#e0e5f0] shadow-lg">
          <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Article body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_280px] gap-12 pb-20">
        <article className="prose-content">
          {post.body.length === 0 ? (
            <div className="text-[#1a2744]/40 text-sm italic text-center py-12 border-2 border-dashed border-[#1a2744]/10 rounded-xl">
              Contenu à venir.
            </div>
          ) : (
            post.body.map((block, i) => {
              if (block.type === "h2")
                return (
                  <h2 key={i} className="text-2xl font-black text-[#1a2744] mt-10 mb-4 leading-snug">
                    {block.content}
                  </h2>
                );
              if (block.type === "h3")
                return (
                  <h3 key={i} className="text-lg font-bold text-[#1a2744] mt-7 mb-3">
                    {block.content}
                  </h3>
                );
              if (block.type === "paragraph")
                return (
                  <p key={i} className="text-[#1a2744]/70 leading-[1.85] mb-5 text-[0.95rem]">
                    {block.content}
                  </p>
                );
              if (block.type === "blockquote")
                return (
                  <blockquote key={i} className="my-8 pl-6 border-l-4 border-[#e63946] bg-[#e63946]/4 rounded-r-xl pr-6 py-4">
                    <Quote size={18} className="text-[#e63946] mb-2" aria-hidden="true" />
                    <p className="text-[#1a2744] font-semibold italic leading-relaxed text-[0.95rem]">{block.content}</p>
                  </blockquote>
                );
              if (block.type === "list" && block.items)
                return (
                  <ul key={i} className="my-5 space-y-2.5" role="list">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-[#1a2744]/70 text-[0.95rem]">
                        <div className="w-5 h-5 bg-[#e63946]/12 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={10} className="text-[#e63946]" strokeWidth={3} />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              if (block.type === "divider") return <hr key={i} className="my-8 border-[#1a2744]/8" />;
              return null;
            })
          )}

          {/* Share footer */}
          <div className="mt-12 pt-8 border-t border-[#1a2744]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[#1a2744] font-bold text-sm mb-0.5">Cet article vous a été utile ?</p>
              <p className="text-[#1a2744]/45 text-xs">Partagez-le avec votre réseau professionnel</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#0077b5] text-white rounded-lg text-xs font-semibold hover:bg-[#005f94] transition-colors"
                aria-label="Partager sur LinkedIn"
              >
                <Linkedin size={13} /> LinkedIn
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a2744] text-white rounded-lg text-xs font-semibold hover:bg-[#0f1a30] transition-colors"
                aria-label="Partager sur X"
              >
                <Twitter size={13} /> X (Twitter)
              </a>
            </div>
          </div>
        </article>

        {/* Sticky sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <div className="bg-[#f8f9fc] border border-[#1a2744]/8 rounded-2xl p-5">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#1a2744]/35 mb-3">À propos de l&apos;auteur</p>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#e63946]/15 bg-[#e0e5f0]">
                  <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-[#1a2744] font-bold text-sm">{post.author.name}</p>
                  <p className="text-[#1a2744]/45 text-xs">{post.author.role}</p>
                </div>
              </div>
              <p className="text-[#1a2744]/50 text-xs leading-relaxed">
                Expert chez AirStruct Consulting, spécialisé dans les stratégies digitales à fort impact.
              </p>
            </div>
            <div className="bg-[#f8f9fc] border border-[#1a2744]/8 rounded-2xl p-5">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#1a2744]/35 mb-3 flex items-center gap-1.5">
                <AlignLeft size={10} />
                Table des matières
              </p>
              <ul className="space-y-1.5">
                {post.body
                  .filter((b) => b.type === "h2")
                  .map((b, i) => (
                    <li key={i} className="text-xs text-[#1a2744]/55 hover:text-[#e63946] cursor-pointer transition-colors leading-snug">
                      {b.content}
                    </li>
                  ))}
                {post.body.filter((b) => b.type === "h2").length === 0 && (
                  <li className="text-xs text-[#1a2744]/30 italic">Aucun sommaire pour cet article.</li>
                )}
              </ul>
            </div>
            <NewsletterWidget />
          </div>
        </aside>
      </div>

      {/* Related articles */}
      <section className="bg-[#f8f9fc] border-t border-[#1a2744]/8 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-[#1a2744]">Articles similaires</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <ArticleCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
