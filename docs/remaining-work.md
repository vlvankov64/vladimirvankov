# Remaining work

The ordered checklist for the current clone. This is the file that answers "what now?" at the start
of a session.

## Status

**Live at https://vladimirvankov.com: 11 pages in two languages (22 routes).** `./bin/dev check` clean, `./bin/dev build` prerenders every
route static, comparison sheets reviewed at 390 / 834 / 1440.

## Setup — done

- [x] `site.config.json` points at the target
- [x] Recon written up in `docs/research-notes.md`
- [x] Project renamed from the framework's `web-clone` placeholder to `vladimirvankov-web` in
      `package.json`, `package-lock.json`, `compose.yaml`, `compose.prod.yaml` and
      `site.config.json`

## Inventory — done

- [x] `scripts/routes.txt` from the target's sitemap, checked against snapshot hrefs
- [x] Status codes checked; two duplicate URLs redirected in `next.config.ts`
- [x] `scripts/assets.txt` derived; 84 files fetched, optimised (22.0 → 15.9 MB) and tabulated

## Foundation — done

- [x] Palette and type scale in `src/app/globals.css`, documented
- [x] Montserrat via `next/font`, with the Cyrillic subset
- [x] Nav, gallery chain and contact details in `src/lib/nav.ts`
- [x] `Header`, `Footer`, `MobileNav`, `Container`, `Section`

## Pages — done

- [x] `/` · `/bio` · `/novini` · both `/novini/*` posts
- [x] `/home/skulptura` · `/home/bijuta` · `/home/plastika` · `/home/kartini`
- [x] Every one of the above again under `/en`, with a БГ/EN switcher, per-locale `<html lang>`,
      canonicals and `hreflang` pairs, and a sitemap entry per locale

## Before calling it shippable

- [x] `./bin/dev check`
- [x] `./bin/dev build`
- [x] Compared with the original at all three widths
- [x] `./bin/dev prod` — all routes 200, both redirects 308, and all 85 assets served from the
      case-sensitive Linux layer with no failures
- [x] Deployment: Vercel publishes `main` — `docs/deployment.md`

## Open questions

| Question                                                                                                                                                                                                                                                | Blocks                   | Raised     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ---------- |
| Both `/novini` posts are unedited Squarespace template content. Hidden from the menu and the sitemap until the owner sends real titles, dates and bodies. To restore: add the line back in `src/lib/nav.ts` and the three paths in `scripts/routes.txt` | `/novini` and both posts | this clone |
| Should the galleries move from `/home/<slug>` to `/<slug>`, with redirects from the old paths?                                                                                                                                                          | nothing — a decision     | this clone |
