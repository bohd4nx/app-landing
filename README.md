<div align="center">

<img src="public/logo.svg" alt="" width="72" height="72">

# app-landing

Landing page template for a mobile app. Next.js, Tailwind CSS, static export.

[![Stars](https://img.shields.io/github/stars/bohd4nx/app-landing?style=flat&color=2f4bd8&label=Stars)](https://github.com/bohd4nx/app-landing/stargazers)
[![Forks](https://img.shields.io/github/forks/bohd4nx/app-landing?style=flat&color=2f4bd8&label=Forks)](https://github.com/bohd4nx/app-landing/forks)
[![License](https://img.shields.io/github/license/bohd4nx/app-landing?style=flat&color=2f4bd8)](LICENSE)

**[Live demo](https://landing.bohd4n.dev)** · **[Report a bug](https://github.com/bohd4nx/app-landing/issues)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.webp">
  <img src="docs/preview-light.webp" alt="Landing page preview" width="860">
</picture>

</div>

## What you get

- Hero with store buttons, rating and a cropped phone screenshot
- Swipeable screenshot gallery with a fullscreen viewer
- Features, pricing, reviews and a collapsible FAQ
- Privacy Policy and Terms of Service rendered from Markdown
- Light and dark theme: follows the system, one button to override
- SEO out of the box: metadata, JSON-LD, sitemap, robots, web manifest, generated social previews
- English copy kept in message files, ready for more languages
- Missing images fall back to a placeholder, and errors go to the console
- Static export: host it anywhere

## Quick start

Requires Node.js 24+ and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

```bash
cp .env.example .env
pnpm build        # static site in out/
pnpm typecheck
pnpm lint          # biome, fixes in place
```

CI runs the same checks and the build on every pull request.

## Make it yours

| What                                                | Where                                                               |
| --------------------------------------------------- | ------------------------------------------------------------------- |
| Name, tagline, description                          | `messages/en/site.json`                                             |
| Features, pricing, reviews, FAQ                     | `messages/en/{features,pricing,reviews,faq}.json`                   |
| Store links, rating, version, social, support email | `src/lib/config/site.ts`                                            |
| Screenshots (first is the hero, 9:19.5)             | `public/assets/screenshots/`, listed in `site.ts`                   |
| Legal text                                          | `content/en/*.md`, titles and dates in `messages/en/legal.json`     |
| Public URL                                          | `SITE_URL` in `.env`, picked up automatically on Vercel and Netlify |

Texts can use `{name}`, `{email}`, `{ios}` and `{android}`; they are filled from the config, so each fact lives in one place.

Icon names are react-icons names from the Fa, Fi and Ri packs (`FiStar`, `RiGithubFill`); for another pack, add it in `src/utils/icons.ts`.

Optional pieces disappear on their own: set a store link to `""` to hide its button, `rating.count` to `0` to hide the rating (and the structured data), `social` to `[]` to hide the footer column, or leave a list in `messages` empty to drop its section. To remove a section completely, also delete it from `src/app/page.tsx` and `src/lib/config/nav.ts`.

Set `STORE.fetchRealData` in `site.ts` to pull name, description, icon, rating and version from the App Store at build time. Set `appStoreAppId` first.

### Rebrand

1. Colors: `--accent` and `--accent-fg` in `src/app/globals.css`, and the same hex values in `src/lib/brand/colors.ts`
2. Logo: `public/logo.svg` and `src/app/icon.svg`, plus the mark in `src/lib/brand/app-icon.tsx`
3. Icon files: re-export `public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` and `src/app/favicon.ico` from the new logo
4. Font: Geist via the `geist` package, set in `src/app/layout.tsx`

The Apple icon and the social preview images are drawn from the code in `src/lib/brand/` at build time.

A screenshot, logo or store icon that is missing or points to a wrong path is swapped for `public/placeholder.svg` and logged with `console.error`; replace that file to restyle it.

Prices in `pricing.json` are free text. `SITE.currency` only feeds the structured data.

## Structure

```
messages/<locale>/       every visible text, one file per section
content/<locale>/        legal pages as Markdown
src/app/                 routes, metadata files, icons, social previews
src/components/
  ui/                    building blocks: section, rating stars, store buttons, safe image
  layout/                page chrome: footer, theme toggle, breadcrumbs, status page
  landing/               hero, screenshots, features, pricing, reviews, faq
  legal/                 legal page and its table of contents
  seo/                   JSON-LD
src/lib/
  config/                site facts and navigation
  app/                   merged app data, App Store lookup
  content/               message lists, legal documents, placeholders
  seo/                   metadata and structured data builders
  brand/                 colors, app icon, social preview images
src/utils/               icons, markdown, slugs, theme helpers
src/i18n/                locales, request config, typed messages
```

## Languages

English only for now, wired through `next-intl` without a locale in the URL. To add one: copy `messages/en` and `content/en` under the new code, add it to `LOCALES` and `OPEN_GRAPH_LOCALES` in `src/i18n/config.ts`, and move the routes under a `[locale]` segment. Canonical and `hreflang` links already read from `LOCALES`.

## Deploy

`pnpm build` writes a static site to `out/`. Set `SITE_URL` to the final origin before building; Vercel and Netlify need no setting. A static export cannot send HTTP headers, so add security headers (CSP, HSTS) at your host.

## License

MIT, see [LICENSE](LICENSE).
