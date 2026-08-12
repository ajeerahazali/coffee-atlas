# Work Card 02 — First Visible Version

## Goal

Build the first visible single-page structure for the content-led directory: hero, ranking explanation, ranking section placeholder, source note, and footer.

## Inputs

- `build-status.md`
- `build-blueprint.md`
- `project-brief.md`
- `architecture.md`
- `design.md`
- `work-cards/02-first-visible-version.md`

## Files likely touched

- `src/App.jsx`
- `src/App.css`

## Instructions for the coding agent

1. Read `build-status.md`, `build-blueprint.md`, and this Work Card before editing.
2. Implement only the first visible content structure.
3. Add a hero section with the project title, Klang location, short promise, primary button linking to the rankings section, and a small not-live-data note.
4. Add a short ranking explanation section that says rankings use static/manual review signals, not live Google Reviews data.
5. Add a ranking section placeholder with a heading and short note that cards will be added next.
6. Add a source note section explaining that source/date-checked details will be shown with the directory data.
7. Add a simple footer with Klang map/search guidance.
8. Keep copy specific to Klang artisan coffee discovery.
9. Update `build-status.md` after verification.
10. Stop after this card.

## What not to do

- Do not add the real coffee card data yet.
- Do not add filter behavior yet.
- Do not add backend, auth, database, live API, payments, or admin features.
- Do not invent live ranking claims.
- Do not copy text, photos, claims, logos, or exact layout from the design inspiration.
- Do not deploy.

## Done when

- The page has the required visible sections in the confirmed order.
- The hero primary button scrolls or jumps to the ranking area.
- The page clearly says data is static/manual and not live.
- `build-status.md` says Work Card 02 is complete and Work Card 03 is next.

## Verification steps

- Run or keep running `npm run dev`.
- Confirm the hero, ranking explanation, ranking placeholder, source note, and footer are visible.
- Confirm the primary button leads to the ranking area.
- Confirm the page does not claim live reviews or official rankings.
- Design check: first section follows `design.md` mood, spacing, CTA style, and mobile rules.

## Localhost test before continuing

After this card, the learner should test:

- The hero title and Klang location are visible on the first screen.
- The primary button moves the page to the ranking section.
- The page includes a visible note that data is static/manual and not live review data.
- On mobile width, the first screen remains readable and the button is not cut off.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after the first visible version is verified and `build-status.md` is updated. Do not continue to Work Card 03 until the learner replies `continue`.

## Status

Complete
