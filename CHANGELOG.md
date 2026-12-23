# Changelog

## Unreleased

- Link to the Hive, where Ambrose the bee lives, from the header and footer, and send `/hive` to its own address. Tighten the header spacing below the `xl` width so the seven links clear the logo.

- Show HoneyDrunk Documentation under its new name and repository URL. Keep existing signal associations on the stable catalog ID.

- Replace the newsletter placeholder with a working studio-update link. Reconcile the website’s own catalog and relationship claims with its bundled-data implementation and Cloudflare hosting.

- Remove duplicate page navigation from the root layout, retaining navigation during the homepage intro; keep the logo out of the document heading hierarchy.

- Refresh November 5 studio positioning and Pocket Quests/Magic Shop progress; remove personal learning tracks from current public content. Clarify the independent studio identity, development versus release status, sector concepts and simulated status/console metrics. Correct the social metadata to the studio account; retain dated historical signals.

- Move honeydrunkstudios.com hosting from Vercel to Cloudflare Workers via the OpenNext Cloudflare adapter: add `wrangler.jsonc`, `open-next.config.ts` and the preview/deploy scripts, serve `next/image` through the Images binding, carry the `vercel.json` security headers into `next.config.ts` for Worker responses and into `public/_headers` for static assets, cache `/_next/static/*` as `public, max-age=31536000, immutable`, document the Workers Builds settings and a cutover that deletes the Vercel DNS records immediately before the first deploy, and ignore the OpenNext and Wrangler build output.

- Correct the September 26 and October 3 signal tags to use the existing `Meta` sector, remove the unsupported `packages` tag and duplicate Pocket Quests identifier, and validate signal tags against existing catalogs before builds. Preserve the older timeline aliases without permitting them in new entries.

- Label Identity/UI entries as observed project progress with formal Grid registration deferred; local dependency cards do not imply ADR acceptance or completed standup.

- Correct Node Contract data to show local Pocket Quests Identity/UI integrations with release limits; remove unsupported MagicShop Pulse/Vault edges and distinguish game custody from shared secret storage.

- Update studio focus and Pocket Quests/Magic Shop detail copy from planning-only status to verified local implementation/first-playable progress. Explain shared UI/themeability and Identity review with confirmed public UI source and passing checks, while distinguishing unpublished npm packages, unproven full login/native validation and unknown game acceptance.

## 2026-10-03

- Reconcile the five studio tracks and dated Pocket Quests, Magic Shop and shared-foundation progress, distinguishing private prototypes, local implementation, merged game work and pending founder/native acceptance.
- Remove the obsolete Flow planning pages, Grid mode, metrics, calculation engine, configuration, navigation and public signal references; the node API intentionally no longer returns retired `flow` scores or calculation-only fields. Retain the unrelated HoneyDrunk.Flow runtime catalog and ordinary animation terminology.
- Remove personal TattedDev website links and the devlog callout. Keep remaining routes and metadata intact; identify deprecated Pipelines relationships as historical and current reusable checks as Actions-owned.

## 2026-09-26

- Refresh the website dependency lockfile to remediate all 29 open GitHub Dependabot alerts observed on this date. Raise the Next.js and ESLint config minimum to 16.3.6 and the PostCSS override to 8.5.28.
- Update transitive packages including sharp 0.35.4, nanoid 3.3.19, fflate 0.6.11/0.8.3, js-yaml 4.3.2 and patched browser tooling.
- Load Next.js ESLint flat configurations directly, fixing the existing circular-configuration loading failure. Existing source lint violations remain visible; no lint rules are suppressed.
