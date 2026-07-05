# AirStruct Consulting — Site Next.js

Converti depuis l'export Figma Make (Vite + React SPA) vers **Next.js 14 (App Router)**
pour avoir de vraies URLs par page/article/étude de cas — indispensable pour le SEO.

## Démarrer

```bash
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## Ce qui a changé par rapport à l'export Figma

- **Vraies routes** au lieu du routing par état React : `/blog/[slug]` et
  `/realisations/[slug]` sont maintenant des pages indexables individuellement par Google,
  avec chacune son `<title>`, sa `meta description` et son Open Graph.
- **`app/sitemap.ts`** et **`app/robots.ts`** générés automatiquement à partir du contenu.
- Le contenu (articles, études de cas, services, stats) est isolé dans `/content/*.ts` —
  un futur branchement CMS (Sanity, Contentful, Strapi...) ne touchera que ces fichiers.
- Le formulaire de contact et la newsletter sont des "client components" isolés
  (`components/ContactForm.tsx`, `components/NewsletterWidget.tsx`) : le reste du site
  reste du HTML statique généré côté serveur, donc rapide et bien indexé.
- Quelques annotations `{{cms.field}}` de l'export original étaient écrites directement
  dans le JSX et auraient empêché la compilation — elles ont été retirées ou déplacées en
  commentaires.

## Prochaines étapes recommandées

1. **Remplacer le contenu placeholder** : `content/blog-posts.ts` et
   `content/case-studies.ts` contiennent des données d'exemple (photos Unsplash, faux
   articles). Remplace-les par le vrai contenu AirStruct.
2. **Remplacer les images Unsplash** par de vraies photos, stockées dans `/public/images`
   et servies avec `next/image` plutôt que `<img>` (meilleur score Core Web Vitals).
3. **Brancher le formulaire de contact** (`components/ContactForm.tsx`) sur un vrai
   service d'envoi (API route Next.js + Resend, ou Formspree).
4. **Mettre à jour `SITE_URL`** dans `app/layout.tsx`, `app/sitemap.ts` et `app/robots.ts`
   avec le vrai nom de domaine une fois déployé.
5. **Déployer sur Vercel** (`vercel.com` → import du repo Git → déploiement automatique).
6. Ajouter Google Search Console + Google Analytics une fois en ligne.

## Structure

```
app/            → une route par dossier (App Router)
components/     → composants partagés (Navbar, Footer, cards, etc.)
content/        → données du site (facilement remplaçables / branchables sur un CMS)
```
