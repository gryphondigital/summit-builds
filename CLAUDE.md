# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

ACI (Arreglo Construction Inc.) is a landing page for an ADU construction company on the San Francisco Peninsula, built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Commands

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run Next.js linting

## Architecture

The entire app lives in `src/app/` using Next.js App Router conventions:

- **`layout.tsx`** — Root layout with Google Fonts (Inter) preloading and global metadata
- **`page.tsx`** — Single-page site composed of inline section components: TopBar, Header, HeroSection, IntroSection, ADUTypesSection, ProcessSection, CostSection, TrustSection, CitiesSection, FinalCTASection, Footer
- **`globals.css`** — Tailwind v4 import and CSS custom properties for the color/theme system

All section components are defined within `page.tsx` as functional components, not extracted into separate files.

## Styling & Theming

Tailwind CSS v4 is configured via `@tailwindcss/postcss` in `postcss.config.mjs` (no separate tailwind config file).

CSS custom properties defined in `globals.css` `:root`:
- `--color-orange: #F97316` (primary accent)
- `--color-navy: #1B2A4A`, `--color-navy-deep: #0F172A`, `--color-navy-dark: #0A1628`
- `--color-light: #F8FAFC`, `--color-border: #E2E8F0`
- Text hierarchy: `--color-text-dark`, `--color-text-body`, `--color-text-body-dark`, `--color-text-muted`

Typography: Inter font throughout (`.font-body` class).

Max-width container: 1440px with px-20 horizontal padding.

## Deployment

Hosted on Vercel, connected to GitHub repo `gryphondigital/summit-builds`. Pushes to `main` trigger automatic deployments.

## Key Conventions

- Path alias: `@/*` maps to `./src/*`
- Images use Next.js `<Image>` component with remote patterns allowed for `images.unsplash.com`
- Icons come from `lucide-react`
- Repeatable content (ADU types, steps, cost cards, cities) is stored in arrays and rendered with `.map()`
- TypeScript strict mode is enabled
