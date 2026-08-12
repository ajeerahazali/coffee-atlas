# Work Card 04 — Save Or Polish

## Goal

Add simple filter chips for `All`, area, vibe, and specialty style so users can narrow the static coffee cards.

## Inputs

- `build-status.md`
- `build-blueprint.md`
- `architecture.md`
- `design.md`
- `work-cards/04-save-or-polish.md`

## Files likely touched

- `src/App.jsx`
- `src/App.css`

## Instructions for the coding agent

1. Read `build-status.md`, `build-blueprint.md`, and this Work Card before editing.
2. Add React state for the selected filter chip.
3. Create filter options from the static coffee data for `All`, area, vibe, and specialty style.
4. Render filters as non-submitting buttons or chips.
5. Make `All` show every coffee card.
6. Make area, vibe, and specialty style chips narrow the visible cards.
7. Show a small result count or empty-state message if a filter has no visible cards.
8. Make the selected filter visually clear without relying on color alone.
9. Do not use `localStorage`; this content-led site does not need saved filter state.
10. Update `build-status.md` after verification.
11. Stop after this card.

## What not to do

- Do not add a search backend.
- Do not add a database.
- Do not store filters in `localStorage`.
- Do not submit forms.
- Do not call live APIs.
- Do not change the project into a multi-page app.
- Do not add login, payments, or admin features.

## Done when

- Filter chips are visible before the ranking cards.
- `All` shows all cards.
- Area chips narrow cards by area.
- Vibe chips narrow cards by vibe.
- Specialty style chips narrow cards by specialty style.
- The selected filter state is clear.
- `build-status.md` says Work Card 04 is complete and Work Card 05 is next.

## Verification steps

- Run or keep running `npm run dev`.
- Click `All` and confirm all cards show.
- Click one area chip and confirm only matching cards show.
- Click one vibe chip and confirm only matching cards show.
- Click one specialty style chip and confirm only matching cards show.
- Confirm filter buttons do not submit or reload the page.
- Design check: filter chips follow `design.md` rounded, touch-friendly, selected-state, and mobile wrapping rules.

## Localhost test before continuing

After this card, the learner should test:

- `All` shows every coffee card.
- At least one area, vibe, and specialty style chip narrows the card list.
- The selected chip is obvious.
- On mobile width, chips wrap neatly and remain easy to tap.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after filter behavior is verified and `build-status.md` is updated. Do not continue to Work Card 05 until the learner replies `continue`.

## Status

Complete
