# Zinom Energies Ltd Website

Premium single-page corporate website for Zinom Energies Ltd, an integrated Nigerian energy and logistics company.

## Technology

- Next.js-compatible React application built with TypeScript
- Vinext/Vite and Cloudflare Workers-compatible Sites runtime
- Tailwind CSS v4 for the CSS build pipeline, with a custom token-based design system
- Lucide icons

## Local development

Requirements: Node.js 22.13 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

The local development server prints its URL in the terminal.

## Quality checks

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm run build:vercel
```

After a production build, the worker-compatible output is written to `dist/`.

## Deployment

- Production: <https://zinom-energies.vercel.app>
- Vercel builds use the native Next.js pipeline configured in `vercel.json`.
- The Vercel project is connected to the GitHub `main` branch for automatic production deployments.

## Project structure

- `app/page.tsx` — single-page content and section composition
- `app/globals.css` — brand tokens, responsive layouts and motion
- `components/` — interactive header and scroll-reveal primitive
- `public/` — deployed logo and optimized website imagery
- `.openai/hosting.json` — Sites project and deployment configuration
- `vercel.json` — Vercel framework and production-build configuration

## Content and assets

The company profile PDF and original SVG/PNG logo remain unchanged in the repository root. The deployed site uses a copied SVG logo from `public/zinom-logo.svg`. Industrial images in `public/images/` are AI-generated, generic illustrations created for this website and are explicitly identified as illustrative in the interface; they do not depict verified Zinom-owned facilities, vehicles or employees.

## Contact behavior

The website uses direct `tel:` and `mailto:` links. No contact form or submission backend is included, so the interface never claims that a message has been submitted.
