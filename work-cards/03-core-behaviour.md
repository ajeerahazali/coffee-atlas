# Work Card 03 — Core Behaviour

## Goal

Add static/manual coffee spot data and render complete ranked coffee cards.

## Inputs

- `build-status.md`
- `build-blueprint.md`
- `architecture.md`
- `design.md`
- `work-cards/03-core-behaviour.md`

## Files likely touched

- `src/App.jsx`
- `src/App.css`

## Instructions for the coding agent

1. Read `build-status.md`, `build-blueprint.md`, and this Work Card before editing.
2. Add a small static/manual data array for Klang artisan coffee spots.
3. Use 6 to 8 entries if available without live API use; otherwise use clearly labelled sample/manual entries.
4. Each entry must include rank, cafe name, area, rating, review count, vibe, specialty style, ranking reason, map URL, date checked, and source note.
5. Render one ranking card per entry.
6. Each card must show rank, cafe name, area, rating, review count, vibe, specialty style, ranking reason, and an external map link.
7. The map link should use descriptive text such as `Open map for [Cafe Name]`.
8. Keep data honesty visible: static/manual, not live, source/date-checked.
9. Update `build-status.md` after verification.
10. Stop after this card.

## What not to do

- Do not call Google Reviews, Google Places, or any live API.
- Do not add API keys or secrets.
- Do not add a database or backend.
- Do not create login, payments, or admin features.
- Do not claim the ranking is official or live.
- Do not add filter behavior yet unless it already exists as a harmless placeholder.
- Do not copy content from another site without attribution.

## Done when

- The ranking section shows complete coffee spot cards.
- Every card has the required fields.
- Every card has a map link.
- The page clearly labels data as static/manual and not live review data.
- `build-status.md` says Work Card 03 is complete and Work Card 04 is next.

## Verification steps

- Run or keep running `npm run dev`.
- Confirm 6 to 8 coffee cards appear, or fewer only if the data is clearly labelled as sample/manual.
- Confirm every card shows rank, cafe name, area, rating, review count, vibe, specialty style, ranking reason, and map link.
- Click at least one map link and confirm it opens an external map/search result.
- Confirm the page includes source/date-checked notes.
- Design check: ranking cards follow `design.md` card/content block style, readable hierarchy, and mobile rules.

## Localhost test before continuing

After this card, the learner should test:

- Ranking cards are visible and easy to compare.
- At least one map link opens a map or search result in a new tab/window.
- The static/manual and date-checked/source note is visible.
- On mobile width, card text and map links are readable and not cut off.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after coffee cards are verified and `build-status.md` is updated. Do not continue to Work Card 04 until the learner replies `continue`.

## Status

Complete
