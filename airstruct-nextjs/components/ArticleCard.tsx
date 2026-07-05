import Link from "next/link";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/content/types";
import { CategoryBadge } from "@/components/Badges";

export function ArticleCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block bg-white border border-[#1a2744]/8 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
      aria-label={`Lire l'article : ${post.title}`}
    >
      <article className="flex flex-col flex-1">
        <div className="aspect-video overflow-hidden bg-[#e0e5f0] relative">
          <img
            src={post.img}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <CategoryBadge category={post.category} color={post.categoryColor} />
          </div>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-sm font-bold text-[#1a2744] mb-2 leading-snug group-hover:text-[#e63946] transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-[#1a2744]/50 text-xs leading-relaxed mb-4 line-clamp-2 flex-1">{post.excerpt}</p>
          <div className="flex items-center justify-between pt-3 border-t border-[#1a2744]/6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full overflow-hidden bg-[#e0e5f0] shrink-0">
                <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-[#1a2744]/55 text-xs">{post.author.name}</span>
            </div>
            <div className="flex items-center gap-2 text-[#1a2744]/35 text-xs">
              <span>{post.date}</span>
              <span>·</span>
              <span className="flex items-center gap-0.5">
                <Clock size={10} /> {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
