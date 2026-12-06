# [Potato Game](https://potatogame.mickschroeder.com)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Content: CC BY-NC 4.0](https://img.shields.io/badge/Content-CC%20BY--NC%204.0-blue.svg)](CONTENT_LICENSE.md)

Website for the iOS/macOS game [Potato Game](https://github.com/mick-schroeder/potatogame). Static Astro 7 site with Tailwind CSS 4 and shadcn-styled components, hosted on Cloudflare Workers.

## Development

Requires Node.js 24 (`.nvmrc`) and pnpm (`corepack enable`):

```sh
nvm install
nvm use
pnpm install
pnpm dev
```

Open `http://localhost:4321`. To build and preview production output:

```sh
pnpm build
pnpm preview
```

## Content

- Site identity and App Store links: `src/config/site.ts`.
- Interface strings (English and Irish): `src/i18n/strings.ts`. English is unprefixed; `/ga/...` serves Irish.
- Privacy policy and terms: the shared ones on mickschroeder.com. The App Store listing links to `/privacy-policy/`, so `public/_redirects` sends it there.
- App icon, store badges and screenshots: `src/assets/`.
- Styles: `src/styles/global.css`, the same as mickschroeder.com.
- `src/components/site/` holds the top bar and footer shared with the other Mick Schroeder sites; keep the copies in step.

## Verification

```sh
pnpm verify
```

This runs formatting, lint and type checks, and a production build.

## Deployment

Every push to `main` builds the site and deploys `dist/` to the `potatogame-mickschroeder-com` Worker (`wrangler.jsonc`) through `.github/workflows/publish.yml`. The workflow needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.

## License

- Code: MIT — see `LICENSE`.
- Content (copy, screenshots, and other media): CC BY-NC 4.0 — see `CONTENT_LICENSE.md`.
