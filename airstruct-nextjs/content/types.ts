// Shared TypeScript types for content — mirrors what a headless CMS would return.
// {{cms.field_name}} comments mark where each field would map to a CMS field later.


export interface Author {
  name: string;    // {{article.author.name}}
  role: string;    // {{article.author.role}}
  avatar: string;  // {{article.author.avatar_url}}
}

export interface ArticleBodyBlock {
  type: "paragraph" | "h2" | "h3" | "blockquote" | "list" | "divider";
  content?: string;
  items?: string[];
}

export interface BlogPost {
  id: number;
  slug: string;       // {{article.slug}}
  featured: boolean;  // {{article.is_featured}}
  title: string;      // {{article.title}}
  excerpt: string;    // {{article.excerpt}}
  category: string;   // {{article.category.name}}
  categoryColor: string;
  author: Author;
  date: string;       // {{article.publish_date}}
  readTime: string;   // {{article.read_time_minutes}}
  img: string;        // {{article.featured_image.url}}
  body: ArticleBodyBlock[];  // {{article.body}} — rich text / block content
}

export interface Metric {
  value: string;  // {{project.metric.value}}
  label: string;  // {{project.metric.label}}
  sub?: string;   // {{project.metric.sub_label}}
}

export interface CaseStudy {
  id: number;
  slug: string;          // {{project.slug}}
  client: string;        // {{project.client_name}}
  industry: string;      // {{project.industry}}
  tag: string;           // {{project.category}}
  result: string;        // {{project.result_highlight}}
  img: string;           // {{project.hero_image.url}}
  logoText: string;      // {{project.client_logo_alt}}
  challenge: string;     // {{project.challenge_text}}
  solution: string;      // {{project.solution_text}}
  results: string[];     // {{project.results_list}}
  metrics: Metric[];     // {{project.key_metrics}}
  testimonial: {
    quote: string;       // {{project.testimonial.quote}}
    author: string;      // {{project.testimonial.author_name}}
    role: string;        // {{project.testimonial.author_role}}
    avatar: string;      // {{project.testimonial.author_avatar}}
  };
}
