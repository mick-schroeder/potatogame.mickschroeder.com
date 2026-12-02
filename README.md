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
- Privacy policy: `src/pages/privacy-policy.md` and `src/pages/ga/privacy-policy.md`.
- Styles: `src/styles/global.css`.

## Optional analytics

Set `GA4_MEASUREMENT_ID` to a GA4 measurement ID, such as `G-XXXXXXXXXX`, as a GitHub Actions variable or in a local `.env` file. This enables Google Analytics through Partytown. When unset, no analytics scripts or Partytown runtime are emitted.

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
