# Airstruct

A web application project organized into separate application directories.

## Repository layout

```text
.
├── airstruct-nextjs/  # Next.js application
└── santy/             # Supporting application or project component
```

## Getting started

The repository currently contains multiple application directories. Choose the application you intend to run, then follow its own package manifest and setup instructions.

For the Next.js application:

```bash
cd airstruct-nextjs
npm ci
npm run dev
```

Open the local URL printed by Next.js (normally `http://localhost:3000`).

Before running `santy/`, inspect its own README and package manifest for its runtime and scripts.

## Development

- Install dependencies inside the relevant application directory.
- Keep secrets in local environment files and provide a sanitized `.env.example`.
- Run the available lint, test, and production build scripts before submitting changes.
- Do not commit generated dependencies or build output.

## Roadmap

- [ ] Document the product purpose and target users
- [ ] Describe the responsibilities and relationship of each sub-project
- [ ] Add screenshots and a verified demo URL
- [ ] Document environment variables and deployment
- [x] Add GitHub Actions lint and production-build checks for `airstruct-nextjs/`

## Author

Maintained by [DOURAYED03](https://github.com/DOURAYED03).
