# Architecture

## Build Shape

Content-led site for Coffee Atlas.

The page helps Klang locals and coffee lovers visiting Klang compare artisan coffee spots using static/manual review signals. It does not use live review APIs, accounts, a backend, or a database.

## Stack Decision

- Vite
- React
- Plain CSS
- Static/manual data inside the frontend code during the build phase
- No backend
- No database
- No authentication
- No payments
- No live API
- No `localStorage`, because this is not a browser-local persistence tool

## Structure Overview

Version one will be a single-page directory with this order:

1. Hero intro: what the directory is and who it helps.
2. Ranking explanation: how spots are ranked using static/manual review signals.
3. Filters: area, vibe, and specialty style.
4. Coffee spot ranking cards.
5. Source note and honesty disclaimer.
6. Footer with map/search guidance.

## Component Map

- `App`: owns the page layout and filter state.
- `HeroSection`: shows the title, Klang location, short promise, primary button, and not-live-data note.
- `RankingExplainer`: explains that rankings use static/manual review signals, not live API data.
- `FilterChips`: non-submitting chips for `All`, area, vibe, and specialty style.
- `CoffeeCardList`: renders the filtered and ranked list of coffee spots.
- `CoffeeCard`: repeated card for one coffee spot.
- `SourceNote`: shows data source/date-checked guidance and honesty disclaimer.
- `Footer`: gives map/search guidance and lightweight project footer text.

## Data / State Model

Each coffee spot card should use one static data object with these fields:

- `rank`: displayed ranking number.
- `name`: cafe or coffee spot name.
- `area`: Klang area or neighborhood.
- `rating`: static/manual rating value.
- `reviewCount`: static/manual review count.
- `vibe`: short atmosphere label.
- `specialtyStyle`: coffee style or reason coffee lovers may care.
- `rankingReason`: short explanation of why it ranks well.
- `mapUrl`: external map link.
- `dateChecked`: when the static/manual data was checked.
- `sourceNote`: short note about where the manual signal came from.

Page state:

- Selected filter chip.
- Derived filtered coffee spot list.

## Storage Logic

No persistent storage is needed for version one.

- No database.
- No backend storage.
- No `localStorage`.
- Data is static/manual and bundled with the frontend during the build phase.

## User Flow

1. User opens the directory page.
2. First mobile screen shows the project title, Klang location, promise, button to rankings, and not-live-data note.
3. User reads how the rankings work.
4. User chooses `All` or a filter chip for area, vibe, or specialty style.
5. User scans ranked coffee cards.
6. User opens a map link for a coffee spot.
7. User can read the source/date-checked note to understand that the data is static/manual, not live review data.

## File Expectations

During the build phase, expect a small Vite + React app with files similar to:

- `package.json`
- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/App.css`

Planning phase must not create those app files yet.

## Constraints

- Single-page content-led site.
- Use static/manual data only.
- Clearly label data as not live review data.
- Include source/date-checked notes.
- Keep one primary action: open map link.
- Keep filters simple and non-submitting.
- Keep layout responsive and mobile-friendly.

## Technical Non-Goals

- No login.
- No database.
- No payments.
- No admin dashboard.
- No backend.
- No live Google Reviews API.
- No secret keys.
- No multi-user features.
- No app implementation during planning.

## Verification Notes

When built later, verify:

- Page loads locally.
- Mobile first screen includes title, Klang location, promise, ranking button, and not-live-data note.
- Ranking cards show rank, cafe name, area, rating, review count, vibe, specialty style, ranking reason, and map link.
- Filter chips narrow the static cards without submitting a form.
- Map links open externally.
- Source/date-checked note is visible.
- Page remains readable and usable on mobile.

## Free Manual Snapshot Decision

The Google Places API expansion was explored, then removed because the learner does not have budget for paid API usage.

Updated rules:

- Use a frontend-only manual snapshot directory.
- Manually check public listing summaries such as rating, review count, and map link.
- Store `lastChecked` on each card.
- Rank cards with `rating * log10(review count + 1)` so review volume affects trust.
- Do not use Google Places API, Pasar API, backend, serverless endpoint, API keys, or secrets.
- Keep the source note clear that the data is not live and must be manually updated.
