# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Summit Builds is a landing page for a home construction/renovation company built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Commands

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run Next.js linting

## Architecture

The entire app lives in `src/app/` using Next.js App Router conventions:

- **`layout.tsx`** — Root layout with Google Fonts (Inter + Space Grotesk) preloading and global metadata
- **`page.tsx`** — Single-page site composed of inline section components: Header, HeroSection, PrimaryServices, StatsSection, SecondaryServices, Testimonials, CTASection, Footer
- **`globals.css`** — Tailwind v4 import and CSS custom properties for the color/theme system

All section components are defined within `page.tsx` as functional components, not extracted into separate files.

## Styling & Theming

Tailwind CSS v4 is configured via `@tailwindcss/postcss` in `postcss.config.mjs` (no separate tailwind config file).

CSS custom properties defined in `globals.css` `:root`:
- `--color-terracotta: #C05A3C` (primary accent)
- `--color-dark: #1a1a1a`, `--color-cream: #F5F3EF`, `--color-warm-gray: #E8E4DC`
- Text hierarchy: `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`, `--color-text-dim`

Typography classes: `.font-heading` (Space Grotesk), `.font-body` (Inter).

Max-width container: 1182px with px-14 horizontal padding.

## Deployment

Hosted on Vercel, connected to GitHub repo `gryphondigital/summit-builds`. Pushes to `main` trigger automatic deployments.

## Key Conventions

- Path alias: `@/*` maps to `./src/*`
- Images use Next.js `<Image>` component with remote patterns allowed for `images.unsplash.com`
- Icons come from `lucide-react`
- Repeatable content (services, stats, testimonials) is stored in arrays and rendered with `.map()`
- TypeScript strict mode is enabled
