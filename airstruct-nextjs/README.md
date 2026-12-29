# AirStruct Consulting — Next.js Website

The public-facing AirStruct Consulting website, built with **Next.js 14 App Router**, **React 18**, **TypeScript** and **Tailwind CSS**.

## Features

- Responsive pages for Home, About, Services, Case Studies, Blog and Contact.
- Dynamic detail routes for blog posts and case studies.
- SEO metadata, Open Graph metadata, sitemap and robots configuration.
- Sanity integration for CMS-managed content.
- Contact form API using Resend.

## Requirements

- Node.js 22.12 or later (also works with the website's Next.js version).
- npm.

## Local development

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | No | Sanity project ID. Defaults to the project configured in `lib/sanity.ts`. |
| `NEXT_PUBLIC_SANITY_DATASET` | No | Sanity dataset. Defaults to `production`. |
| `RESEND_API_KEY` | For email delivery | Private Resend API key. |
| `RESEND_TO_EMAIL` | For email delivery | Destination inbox for contact requests. |
| `RESEND_FROM_EMAIL` | For email delivery | Sender address verified with Resend. |
| `CONTACT_EMAIL` | No | Legacy fallback for the destination inbox when `RESEND_TO_EMAIL` is not set. |

The contact API returns an error when `RESEND_API_KEY` is not configured. Use a verified sender domain for production email delivery. Keep `.env.local` private and never commit real credentials.

## Available scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Project structure

```text
app/          Next.js routes, metadata, sitemap and API routes
components/   Shared UI components
content/      Local content and site configuration
lib/          Sanity client and content fetching
```

## Production checklist

- Confirm `SITE_URL` in `content/site-config.ts` matches the real public domain.
- Configure Sanity project and dataset values.
- Configure Resend environment variables and verify the sender domain.
- Replace demonstration blog posts, case studies and imagery with approved company content.
- Run `npm run lint` and `npm run build` before deployment.
