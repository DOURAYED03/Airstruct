# AirStruct Consulting

A French-language digital consulting website built with **Next.js 14**, **React 18** and **TypeScript**. The repository also contains the Sanity Studio used to manage editorial content.

## Applications

| Directory | Purpose | Main technologies |
| --- | --- | --- |
| `airstruct-nextjs/` | Public website: pages, services, case studies, blog and contact form | Next.js App Router, React, TypeScript, Tailwind CSS |
| `santy/my-sanity-project/` | Content management studio and schemas | Sanity Studio 6, TypeScript |

The website reads blog posts, case studies, services, statistics and partner data from Sanity. Local TypeScript content modules are also kept in `airstruct-nextjs/content/`.

## Features

- Responsive company website with Home, About, Services, Case Studies, Blog and Contact pages.
- Individual routes for blog posts and case studies.
- SEO metadata, Open Graph metadata, sitemap and robots configuration.
- Sanity integration for editorial content.
- Contact form API powered by Resend.
- Automated lint and production-build checks with GitHub Actions.

## Requirements

- Node.js 22.12 or later (required by the Sanity Studio).
- npm.
- A Sanity project for CMS-backed content.
- A Resend account and verified sender domain to send contact-form emails.

## Run the website locally

```bash
cd airstruct-nextjs
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Website environment variables

Create `airstruct-nextjs/.env.local` from `airstruct-nextjs/.env.example`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID (the repository currently has a public fallback). |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset, normally `production`. |
| `RESEND_API_KEY` | Resend API key used by the contact endpoint. |
| `RESEND_TO_EMAIL` | Inbox that receives contact requests. |
| `RESEND_FROM_EMAIL` | Verified sender address authorized by Resend. |

The contact endpoint also accepts `CONTACT_EMAIL` as a fallback recipient variable. Never commit real API keys or private credentials.

## Run Sanity Studio locally

```bash
cd santy/my-sanity-project
npm ci
npm run dev
```

The Studio is configured for the Sanity project and dataset in `sanity.config.ts`. Its project ID is public configuration, not an API secret. Use Sanity access controls for publishing permissions.

## Quality checks

The GitHub Actions workflow runs the following checks when either application changes:

- Website: `npm ci`, ESLint and `next build`.
- Sanity Studio: `npm ci` and `sanity build`.

Run the website checks locally:

```bash
cd airstruct-nextjs
npm ci
npm run lint
npm run build
```

Run the Studio build locally:

```bash
cd santy/my-sanity-project
npm ci
npm run build
```

## Deployment notes

- Deploy the Next.js application from `airstruct-nextjs/` (for example, with Vercel).
- Configure the environment variables in the hosting provider before enabling the contact form.
- Update `SITE_URL` in `airstruct-nextjs/content/site-config.ts` if the production domain differs from the configured value.
- Deploy the Sanity Studio separately using the Sanity CLI when required.

## Repository maintenance

Generated output, dependency folders and local environment files are excluded by the root `.gitignore`. Keep lockfiles committed and use `npm ci` for reproducible installs.

---

Maintained by [DOURAYED03](https://github.com/DOURAYED03).
