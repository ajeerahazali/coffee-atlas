# Build Blueprint

## Source Files

This blueprint combines the confirmed planning decisions from:

- `project-brief.md`
- `architecture.md`
- `design.md`
- `build-status.md`

The chat is not the source of truth. These files are the source of truth for the build.

## Project Identity

- Project name: Coffee Atlas
- Location focus: Klang, Selangor, Malaysia
- Target users: Klang locals looking for new cafes and coffee lovers visiting Klang
- One-sentence concept: A mobile-friendly directory that helps users compare artisan coffee spots in Klang using ranked cards with ratings, review counts, area, vibe, and map links.

## Build Shape

Content-led site.

The main value is reading, comparing, filtering, and opening map links for coffee spots. It is not a browser-local persistence tool and does not need saved user data.

## Version-One Promise

Version one is successful when it shows a polished, mobile-friendly coffee directory with:

- A clear hero for Coffee Atlas.
- A short explanation of how rankings work.
- Simple filter chips for `All`, area, vibe, and specialty style.
- Clear ranking cards for artisan coffee spots.
- Each card showing rank, cafe name, area, rating, review count, vibe, specialty style, short ranking reason, and map link.
- A visible source/date-checked note explaining that data is static/manual, not live review data.
- One clear primary action: open a map link for a coffee spot.

## Scope Lock

### Now

- Build a single-page content-led directory.
- Use Vite + React + plain CSS.
- Use static/manual coffee spot data in the frontend.
- Show ranked artisan coffee cards for Klang.
- Include rating, review count, area, vibe, specialty style, ranking reason, and map link.
- Add simple non-submitting filter chips.
- Make the layout responsive and mobile-friendly.
- Clearly label the data as static/manual and not live review data.
- Include source/date-checked notes.

### Later

- Add stronger filtering by area, vibe, or specialty coffee style.
- Add more Klang coffee spots.
- Improve ranking rules if better source data becomes available.
- Consider live review data only with trainer approval and a suitable API plan.

### Never

- No login today.
- No database today.
- No payments today.
- No admin dashboard today.
- No backend today.
- No live Google Reviews API today.
- No secret keys.
- No multi-user features.
- No invented live review claims.
- No fake testimonials, fake logos, or copied brand identity.

## Architecture Summary

Use a small single-page React app.

Recommended page order:

1. Hero intro: explain what the directory is and who it helps.
2. Ranking explanation: explain that ranking uses static/manual review signals.
3. Filters: area, vibe, and specialty style chips.
4. Coffee spot ranking cards.
5. Source note and honesty disclaimer.
6. Footer with map/search guidance.

Recommended component map:

- `App`: owns the page layout and selected filter state.
- `HeroSection`: shows title, Klang location, short promise, primary button, and not-live-data note.
- `RankingExplainer`: explains the static/manual ranking method.
- `FilterChips`: renders non-submitting chips for `All`, area, vibe, and specialty style.
- `CoffeeCardList`: renders filtered ranked cards.
- `CoffeeCard`: renders one coffee spot card.
- `SourceNote`: explains source/date-checked and not-live-data status.
- `Footer`: provides map/search guidance.

## Data / State / Storage Rules

Each coffee spot should be represented as one static data object with these fields:

- `rank`: ranking number displayed on the card.
- `name`: cafe or coffee spot name.
- `area`: Klang area or neighborhood.
- `rating`: static/manual rating value.
- `reviewCount`: static/manual review count.
- `vibe`: atmosphere label.
- `specialtyStyle`: coffee style or reason coffee lovers may care.
- `rankingReason`: short explanation of why it ranks well.
- `mapUrl`: external map link.
- `dateChecked`: when the static/manual data was checked.
- `sourceNote`: short note about the manual signal source.

State rules:

- Keep only selected filter state in React.
- Derive the visible card list from the selected filter.
- Do not store user data.
- Do not use `localStorage`.
- Do not call external APIs.

Storage rules:

- No database.
- No backend storage.
- No browser persistence.
- Static/manual data is bundled in the frontend.

Data honesty rules:

- Do not claim the ratings are live.
- Do not claim rankings are official.
- If using sample data, label it clearly as sample/static/manual.
- Include a date-checked/source note in the UI.
- Do not invent unverifiable claims such as “best in Malaysia” or “rated by thousands” unless clearly marked as sample and approved.

## Design Direction Summary

Design inspiration URL:

https://designmd.ai/chef/cafeblend

Borrow only:

- Warm cafe color mood.
- Mobile-friendly feel.
- Premium but approachable coffee browsing mood.
- Card-first browsing that makes spots easy to compare.

Do not copy:

- Logo.
- Brand name.
- Exact text.
- Photos.
- Claims.
- Exact layout.
- Any design identity that makes this project look like the inspiration site.

Visual mood:

- Premium and calm.
- Warm local cafe feel.
- Trustworthy enough for ranking cards.
- Friendly enough for cafe discovery.

Design implementation rules:

- Use a warm coffee-inspired palette: cream, warm beige, espresso brown, soft caramel, and muted dark text.
- Use one stronger accent color for primary actions and selected filters.
- Avoid low-contrast brown-on-brown text.
- Use clear spacing so cards feel calm, not crowded.
- Keep the first mobile screen focused on title, Klang location, promise, primary action, and not-live-data note.
- Make ranking cards visually stronger than the explanation sections.
- Make filter chips rounded, touch-friendly, and clearly selected when active.
- Make map links look like the main action inside each card.
- Keep source notes visible but less dominant than rankings.

Accessibility rules:

- Use semantic headings in order.
- Use readable text sizes on mobile.
- Use descriptive map link text.
- Keep buttons keyboard-focusable.
- Show visible focus states.
- Do not rely on color alone for selected filters.
- Maintain sufficient contrast for body text, buttons, and chips.

## Implementation Rules

- Build only after Work Cards are created and the learner says `Start Work Card 01`.
- Implement one Work Card at a time.
- Keep changes small and beginner-readable.
- Prefer simple React state and straightforward component structure.
- Use plain CSS, not Tailwind, unless the trainer explicitly changes the stack.
- Do not add dependencies unless a Work Card explicitly allows it.
- Do not install packages during planning.
- Do not initialize Git during planning.
- Do not create app code until the build phase begins.
- Do not add backend, auth, database, payments, live APIs, secret keys, uploads, admin access, or multi-user sync.
- Keep all copy honest and specific to Klang artisan coffee discovery.
- Keep one primary action: opening map links.

## File and Folder Expectations

Planning files:

- `project-brief.md`
- `architecture.md`
- `design.md`
- `build-blueprint.md`
- `build-status.md`
- `work-cards/*.md`

Expected app files later, during the build phase only:

- `package.json`
- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/App.css`

Do not create the app files until the learner starts the first Work Card.

## Work Card Plan

Recommended Work Cards for this project:

1. Work Card 01: Scaffold the Vite + React app and confirm it runs locally.
2. Work Card 02: Build the static page structure with hero, ranking explanation, ranking area, source note, and footer.
3. Work Card 03: Add static/manual coffee spot data and render ranking cards.
4. Work Card 04: Add filter chips for `All`, area, vibe, and specialty style.
5. Work Card 05: Apply warm premium cafe styling and mobile responsive layout.
6. Work Card 06: Verify content honesty, map links, accessibility basics, and mobile behavior.

Each Work Card should include:

- Goal.
- Files to edit.
- Exact implementation steps.
- Verification steps.
- Stop condition.

## Review Mirror

After the Work Cards are implemented, review the project against these questions:

- Does the page match the confirmed content-led build shape?
- Does it avoid login, database, payments, backend, and live APIs?
- Are rankings clearly labelled as static/manual and not live?
- Are all ranking cards complete and readable?
- Do filter chips work without submitting a form?
- Do map links open the intended external map pages?
- Does the first mobile screen show title, Klang location, promise, primary action, and not-live-data note?
- Is the design warm, premium, calm, and mobile-friendly?
- Are there any fake logos, fake testimonials, fake live stats, or lorem ipsum text?
- Is there one clear primary action?

Make the single smallest useful fix after review, then update `build-status.md`.

## Proof Ladder

Use this proof ladder later in the build/check/ship phases:

1. Local proof: app runs locally without errors.
2. Content proof: page shows the hero, ranking explanation, filters, cards, source note, and footer.
3. Interaction proof: filter chips narrow cards and map links open externally.
4. Mobile proof: page is readable and usable at phone width.
5. Honesty proof: not-live-data and source/date-checked notes are visible.
6. Accessibility proof: keyboard focus, headings, contrast, and link text are acceptable.
7. Ship proof: GitHub + Vercel publishing later if the build reaches Ship phase.

## 60-Second Explanation Template

Use this template when presenting the finished project:

"This is Coffee Atlas, a mobile-friendly coffee-first guide for people looking for cafés, roasters, beans, guides, and events. It helps users compare coffee spots with ranked cards showing rating, review count, area, vibe, specialty style, and map links. The rankings are not live Google Reviews data; they use static/manual review signals with source and date-checked notes so the page stays honest. The build is a single-page Vite and React site with simple filters and a warm premium cafe design."

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, and the current work card before editing.
- Implement only the current work card.
- Do not jump ahead.
- Stop after verification.
- Update `build-status.md` after each work card.
- Do not add backend/auth/database/API unless the blueprint explicitly allows it.
- Do not add secrets or keys to code.
- Do not invent claims, testimonials, logos, or real numbers.
- Apply the guardrails for the confirmed build shape: content-led site.
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping.
- Do not create login, payments, database, admin dashboard, live review API, or multi-user behavior.
- Keep the page single-purpose and beginner-safe.
- Keep the primary action focused on map links.
- Keep review data static/manual and visibly labelled as not live.
- Do not copy the design inspiration brand, logo, text, photos, claims, or exact layout.

## Free Manual Snapshot Decision

Google Places API was considered after trainer approval, but the learner does not have budget for paid API usage. The project returns to a free frontend-only approach.

Implementation guardrails:

- Do not use Google Places API or any paid reviews API.
- Do not add backend, serverless endpoint, API keys, secrets, database, login, payments, or admin dashboard.
- Use manually checked public listing snapshots for rating, review count, and map link.
- Add `lastChecked` to each card.
- Rank cards by `rating * log10(review count + 1)`.
- Keep the source note clear that data is not live and must be manually updated.
- Optional future discovery source: OpenStreetMap/Overpass for free cafe discovery only, not reviews.
