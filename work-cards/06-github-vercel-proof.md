# Work Card 06 — GitHub Vercel Proof

## Goal

Prepare final proof for GitHub and Vercel publishing after the local build is complete.

## Inputs

- `build-status.md`
- `build-blueprint.md`
- `design.md`
- `work-cards/06-github-vercel-proof.md`

## Files likely touched

- `build-status.md`
- Possibly `README.md` only if the learner or trainer explicitly asks for it during ship proof

## Instructions for the coding agent

1. Read `build-status.md`, `build-blueprint.md`, and this Work Card before editing.
2. Confirm the local app still runs with `npm run dev`.
3. Confirm the production build command works if the project has one, usually `npm run build`.
4. Confirm the page satisfies the Proof Ladder in `build-blueprint.md`.
5. If the learner asks to publish, follow the Ship prompt later; otherwise record local proof only.
6. If GitHub/Vercel proof is performed, record the relevant proof link or fallback proof in `build-status.md`.
7. Stop after recording proof.

## What not to do

- Do not deploy unless the learner explicitly starts the Ship phase or trainer approves.
- Do not create secrets or API keys.
- Do not add backend, auth, database, payments, live API, or admin features.
- Do not initialize Git unless the Ship phase instructions explicitly ask for it.
- Do not claim Vercel is complete unless there is a real URL or accepted fallback proof.
- Do not create app code beyond the smallest proof fix if verification fails.

## Done when

- Local proof is recorded.
- Build proof is recorded if available.
- GitHub/Vercel proof or fallback proof is recorded only if actually performed.
- `build-status.md` accurately reflects the final verified state.

## Verification steps

- Run `npm run dev` and confirm the app opens locally.
- Run `npm run build` if available and confirm it completes.
- Confirm filters, map links, source note, and mobile layout still work.
- Confirm the project still avoids backend, auth, database, payments, live API, and secrets.
- Design check: final proof still follows `design.md` visual mood, mobile rules, accessibility basics, and anti-slop rules.

## Localhost test before continuing

After this card, the learner should test:

- The local app opens and still shows the finished directory.
- Filters, map links, and source notes still work.
- The page is still readable on mobile width.
- If Vercel proof is performed later, the deployed URL shows the same finished page.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after proof is recorded. Do not deploy or make a GitHub/Vercel claim unless the Ship phase is explicitly started and completed.

## Status

Complete with local proof only
