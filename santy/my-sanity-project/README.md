# AirStruct Content Studio

Sanity Studio 6 workspace for managing the editorial content used by the AirStruct Consulting website.

## Content types

The Studio defines schemas for:

- Blog posts
- Case studies
- Services
- Partners
- Statistics

The website reads this content through its Sanity client in `airstruct-nextjs/lib/`.

## Requirements

- Node.js 22.12 or later (required by Sanity Studio 6).
- npm.
- Access to the configured Sanity project and dataset.

## Local development

```bash
npm ci
npm run dev
```

The Studio configuration currently targets the `production` dataset of the AirStruct Sanity project. The project ID in `sanity.config.ts` and `sanity.cli.ts` is public project configuration; it is not an API token.

## Available scripts

```bash
npm run dev
npm run build
npm run deploy
npm run deploy-graphql
npm run start
```

## Deployment

Run `npm run deploy` when you are ready to publish the Studio to Sanity. Make sure your Sanity account has the appropriate project permissions before deploying.

Do not commit Sanity API tokens or other private credentials.
