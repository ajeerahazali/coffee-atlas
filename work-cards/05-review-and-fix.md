# Work Card 05 — Review And Fix

## Goal

Apply the warm premium cafe styling, verify mobile responsiveness, and make the smallest useful fixes found during review.

## Inputs

- `build-status.md`
- `build-blueprint.md`
- `design.md`
- `work-cards/05-review-and-fix.md`

## Files likely touched

- `src/App.jsx`
- `src/App.css`
- `build-status.md`

## Instructions for the coding agent

1. Read `build-status.md`, `build-blueprint.md`, `design.md`, and this Work Card before editing.
2. Apply the confirmed visual mood: premium and calm, with a warm local cafe feel.
3. Use a warm coffee-inspired palette with cream, warm beige, espresso brown, soft caramel, and muted dark text.
4. Improve card spacing, typography hierarchy, filter chip style, selected chip style, map link style, and source note style.
5. Check mobile width and fix any cut-off text, cramped buttons, or crowded cards.
6. Check the Review Mirror questions in `build-blueprint.md`.
7. Make only the smallest useful fixes needed for content honesty, map links, accessibility basics, and mobile behavior.
8. Update `build-status.md` after verification.
9. Stop after this card.

## What not to do

- Do not add new major features.
- Do not add a backend, database, auth, payments, admin, live API, or secret keys.
- Do not replace the static/manual data model.
- Do not copy logo, text, photos, claims, or exact layout from the design inspiration.
- Do not make broad redesigns that ignore `design.md`.
- Do not deploy yet.

## Done when

- The page visually matches the warm premium cafe direction.
- The hero, filters, cards, map links, source note, and footer are readable on mobile.
- The source/date-checked and not-live-data notes are visible.
- Map links work.
- There are no fake logos, fake testimonials, fake live stats, or lorem ipsum.
- `build-status.md` says Work Card 05 is complete and Work Card 06 is next.

## Verification steps

- Run or keep running `npm run dev`.
- Review the full page at desktop width.
- Review the full page at mobile width.
- Confirm filter chips are keyboard-focusable and visibly selected.
- Confirm map links have descriptive text.
- Confirm the page does not claim live or official rankings.
- Design check: layout, color mood, typography, cards, CTA style, accessibility basics, and mobile behavior follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- The page feels premium and calm with a warm cafe mood.
- On mobile width, text, buttons, chips, and cards are not cut off.
- Map links still work after styling.
- The source/date-checked and not-live-data notes are still visible.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after review fixes are verified and `build-status.md` is updated. Do not continue to Work Card 06 until the learner replies `continue`.

## Status

Complete
