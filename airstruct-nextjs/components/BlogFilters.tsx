"use client";

import { useState } from "react";
import Link from "next/link";
import { Layers } from "lucide-react";
import type { BlogPost } from "@/content/types";
import { ALL_BLOG_CATEGORIES, POSTS_PER_PAGE } from "@/content/services";
import { ArticleCard } from "@/components/ArticleCard";
import { Pagination } from "@/components/Pagination";
import { NewsletterWidget } from "@/components/NewsletterWidget";

function BlogEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-8 text-center">
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-[#f0f2f7] rounded-full flex items-center justify-center">
          <Layers size={36} className="text-[#1a2744]/20" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-[#1a2744] mb-2">Aucun article publié pour l&apos;instant</h3>
      <p className="text-[#1a2744]/50 text-sm max-w-sm leading-relaxed">
        Notre équipe rédige actuellement les premiers articles. Revenez bientôt ou inscrivez-vous à notre newsletter
        pour être notifié dès la première publication.
      </p>
    </div>
  );
}

export function BlogFilters({ posts, featuredId }: { posts: BlogPost[]; featuredId: number }) {
  const [categoryFilter, setCategoryFilter] = useState("Tous");
  const [page, setPage] = useState(1);

  const filtered =
    categoryFilter === "Tous"
      ? posts.filter((p) => p.id !== featuredId)
      : posts.filter((p) => p.category === categoryFilter && p.id !== featuredId);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  return (
    <div className="grid lg:grid-cols-[1fr_300px] gap-12">
      <div>
        {/* Category filter tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-[#1a2744]/8">
          <span className="text-[#1a2744]/35 text-xs mr-1 hidden sm:block">Filtrer :</span>
          {ALL_BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategoryFilter(cat);
                setPage(1);
              }}
              aria-pressed={categoryFilter === cat}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                categoryFilter === cat ? "bg-[#1a2744] text-white" : "bg-[#f0f2f7] text-[#1a2744]/60 hover:bg-[#1a2744]/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {paginated.length === 0 ? (
          <BlogEmptyState />
        ) : (
          <>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginated.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
            </div>
            {totalPages > 1 && (
              <Pagination
                current={page}
                total={totalPages}
                onChange={(p) => {
                  setPage(p);
                  window.scrollTo({ top: 0 });
                }}
              />
            )}
          </>
        )}
      </div>

      {/* Sidebar */}
      <aside aria-label="Barre latérale du blog">
        <div className="sticky top-24 space-y-6">
          <div className="bg-[#f8f9fc] border border-[#1a2744]/8 rounded-2xl p-5">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-[#1a2744]/45 mb-4 flex items-center gap-1.5">
              <Layers size={10} /> Catégories
            </h2>
            <ul className="divide-y divide-[#1a2744]/6">
              {ALL_BLOG_CATEGORIES.filter((c) => c !== "Tous").map((c) => {
                const count = posts.filter((p) => p.category === c).length;
                return (
                  <li key={c}>
                    <button
                      onClick={() => {
                        setCategoryFilter(c);
                        setPage(1);
                      }}
                      className="flex items-center justify-between w-full text-xs text-[#1a2744]/60 hover:text-[#e63946] transition-colors py-2.5 font-medium"
                    >
                      <span>{c}</span>
                      <span className="bg-[#1a2744]/8 text-[#1a2744]/45 px-2 py-0.5 rounded-full text-[10px] font-bold">{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <NewsletterWidget />

          <div className="bg-[#f8f9fc] border border-[#1a2744]/8 rounded-2xl p-5">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-[#1a2744]/45 mb-4">Derniers articles</h2>
            <ul className="space-y-3.5">
              {posts.slice(0, 3).map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="flex gap-3 group text-left w-full">
                    <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#e0e5f0]">
                      <img src={p.img} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[#1a2744] text-xs font-semibold leading-snug line-clamp-2 group-hover:text-[#e63946] transition-colors">
                        {p.title}
                      </p>
                      <p className="text-[#1a2744]/35 text-[10px] mt-1">{p.date}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
