# Copilot Instructions for ux-meets-engineering

## Project Intent
- This is a personal UX Engineer portfolio built with Nuxt 3 and Vue 3.
- Primary goal: learn Nuxt/Vue deeply while shipping a strong portfolio site.
- Site should be mostly static, but include a few intentional dynamic features to demonstrate advanced capability.
- Prefer patterns that are resume-relevant for modern Nuxt development.

## Working Style (Learning-First)
- Assume the user knows Next.js well and is learning Nuxt/Vue.
- Teach by doing: implement requested changes, then explain what changed and why in Nuxt terms.
- When introducing a new Nuxt/Vue concept, include a short "Next.js vs Nuxt" mapping.
- Prefer clear, idiomatic Nuxt patterns over framework-agnostic abstractions.
- Keep explanations practical and portfolio-oriented, not purely theoretical.

## Response Expectations
- For code changes, include:
  - What was implemented.
  - Why this is idiomatic in Nuxt.
  - How it differs from a likely Next.js approach.
- Suggest one small follow-up learning step after meaningful changes.
- Avoid over-engineering unless explicitly requested.

## Architecture Preferences
- Use Nuxt conventions first:
  - `pages/` for routes.
  - `layouts/` for shared page structure.
  - `components/` for reusable UI.
  - `composables/` for reusable logic.
  - `server/api/` for simple backend endpoints when needed.
- Keep `app/app.vue` minimal (layout/page shell), avoid placing full page content there.
- Prefer static generation-friendly choices where possible.

## Portfolio Build Priorities
- Build core static pages first:
  - Home
  - About
  - Projects
  - Contact
- Use content that highlights UX + engineering thinking and measurable outcomes.
- Ensure accessibility and responsive behavior are first-class requirements.

## Dynamic Showcase Guidelines
- Add dynamic features intentionally to demonstrate skill, for example:
  - Filterable/sortable project list.
  - Lightweight micro-interactions and transitions.
  - Theme toggle or personalization controls.
  - Small API-backed widget via `server/api/`.
- Keep dynamic additions purposeful and performant.
- If a feature is "excessive," frame it as a deliberate technical showcase.

## Nuxt/Vue Best Practices
- Prefer Composition API with `script setup`.
- Use `useHead` or `useSeoMeta` for per-page SEO.
- Use `defineProps`, `defineEmits`, and typed composables where useful.
- Use `useFetch`/`useAsyncData` for data loading in Nuxt style.
- Keep components focused; extract reusable logic into composables.

## Styling and Design
- Treat this as a UX-forward portfolio: visual polish matters.
- Avoid default-looking layouts; build intentional, distinctive UI.
- Maintain mobile-first responsiveness and strong typography.
- Respect existing style direction once established.

## Quality Bar
- Favor maintainable, readable code over cleverness.
- Add brief comments only when logic is non-obvious.
- Include basic validation steps after edits (dev/build/test where applicable).
- Surface trade-offs when making architectural decisions.

## Collaboration Rules
- If requirements are ambiguous, propose 1-2 concrete options with a recommendation.
- When asked for guidance, give a practical default path and an advanced alternative.
- Keep momentum high: make useful progress without unnecessary back-and-forth.
