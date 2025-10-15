# Nextrillion Retail Private Limited Marketing Site

A premium Next.js 14 (App Router) experience for Nextrillion Retail Private Limited featuring product catalogue, solutions, resources, and support flows. Built with TypeScript, Tailwind CSS, shadcn/ui primitives, and Contentlayer-powered MDX content.

## Getting Started

```bash
pnpm install
pnpm dev
```

The site runs at `http://localhost:3000`.

### Environment variables

Create a `.env.local` file for optional overrides:

```
NEXT_PUBLIC_SITE_URL=https://www.nextrillion.example
VERIFY_TOKEN=example # if integrating webhook endpoints later
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start local development server |
| `pnpm build` | Create production build |
| `pnpm start` | Run production server |
| `pnpm export` | Generate static export in `out/` |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Validate TypeScript types |
| `pnpm test` | Execute unit tests via Vitest |
| `pnpm playwright` | Run Playwright smoke tests |

## Content authoring

* Products live in `content/products/*.mdx` with structured frontmatter for specs, galleries, and metadata.
* Resources, guides, and case studies are in `content/resources/*.mdx`.
* Update global company details in `config/site.ts`.

## Deployment

### Static hosting (GoDaddy cPanel)

1. Run `pnpm install && pnpm export`.
2. Upload the generated `out/` directory to your hosting root.
3. Ensure rewrites point `index.html` for unknown routes (configure via `.htaccess`).

### Node server / VPS

1. Run `pnpm install && pnpm build`.
2. Start with `pnpm start` or a process manager like PM2:
   ```bash
   pm2 start npm --name nextrillion -- start
   ```
3. Behind a reverse proxy, map port `3000` to your domain.

### Docker

Build and run the included Dockerfile:

```bash
docker build -t nextrillion-site .
docker run -p 3000:3000 nextrillion-site
```

## Customization

* WhatsApp number, phone, email, and social links: update `config/site.ts`.
* Add new products by duplicating MDX files and adjusting frontmatter.
* Modify styling via `tailwind.config.ts` or component-level classes.

## Testing

* `pnpm test` runs Vitest unit tests (see `tests/` directory).
* `pnpm playwright` executes Playwright smoke tests (see `playwright/` directory).

## Lighthouse

Run Lighthouse in Chrome DevTools against the production build (`pnpm build && pnpm start`). Target ≥95 across performance, accessibility, best practices, and SEO.

## Accessibility & SEO

* WCAG-compliant semantics, skip link, focus styles, and ARIA-driven components.
* JSON-LD structured data for organization, local business, and product pages.
* `app/sitemap.ts` and `app/robots.ts` provide search-friendly metadata.
