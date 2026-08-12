import { useEffect, useState } from 'react'

const cafes = [
  {
    id: 'hulu-cafe-bandar-bukit-raja',
    name: 'Hulu Cafe - Bandar Bukit Raja',
    city: 'Klang, Selangor',
    area: 'Bandar Bukit Raja',
    rating: 4.4,
    reviewCount: 924,
    vibe: 'Aesthetic hangout',
    style: 'Matcha, coffee and desserts',
    categories: ['Brunch', 'Chill'],
    openingHours: 'Check live hours',
    bestFor: 'A polished cafe stop around Bandar Bukit Raja with drinks, desserts, and a roomy hangout feel.',
    note: 'Ranks strongly because it combines a solid rating with the largest review volume in this snapshot.',
    mapUrl: 'https://www.google.com/maps/search/Hulu+Cafe+Bandar+Bukit+Raja+Klang',
    lastChecked: '12 Aug 2026',
    sourceName: 'Wanderlog listing snapshot',
    sourceUrl: 'https://wanderlog.com/place/details/8926012/hulu-cafe-bandar-bukit-raja-klang',
    sourceNote: 'Wanderlog listed 4.4 from 924 reviews for the Bandar Bukit Raja Klang location.',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Barista pouring latte art into a coffee cup',
  },
  {
    id: 'coffee-origins-bandar-botanik',
    name: 'Coffee Origins',
    city: 'Klang, Selangor',
    area: 'Bandar Botanik',
    rating: 4.3,
    reviewCount: 500,
    vibe: 'Dessert and dinner cafe',
    style: 'Coffee, cakes and meals',
    categories: ['Brunch', 'Chill', 'Work-friendly'],
    openingHours: 'Check live hours',
    bestFor: 'A familiar Klang cafe option when the plan includes coffee, dessert, and proper food.',
    note: 'Ranks well on review volume, but the rating is lower than the small specialty picks.',
    mapUrl: 'https://www.google.com/maps/search/Coffee+Origins+Bandar+Botanik+Klang',
    lastChecked: '12 Aug 2026',
    sourceName: 'BizMalay public listing',
    sourceUrl: 'https://www.bizmalay.com/en/coffee-origins-03-3318-9506',
    sourceNote: 'BizMalay listed 4.3 stars with 500+ reviews and a Bandar Botanik Klang address.',
    imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Fresh coffee being prepared in a cafe',
  },
  {
    id: 'sundaze-coffee-klang',
    name: 'Sundaze Coffee',
    city: 'Klang, Selangor',
    area: 'Klang',
    rating: 4.2,
    reviewCount: 237,
    vibe: 'Brunch and coffee',
    style: 'Flat white, brunch and croffles',
    categories: ['Brunch', 'Work-friendly', 'Chill'],
    openingHours: 'Check live hours',
    bestFor: 'A relaxed brunch-style coffee stop when you want food choices with your cup.',
    note: 'A balanced pick with a decent review base and coffee mentions in recent listing summaries.',
    mapUrl: 'https://www.google.com/maps/search/Sundaze+Coffee+Klang',
    lastChecked: '12 Aug 2026',
    sourceName: 'Wanderlog listing snapshot',
    sourceUrl: 'https://wanderlog.com/place/details/5770522/sundaze-coffee',
    sourceNote: 'Wanderlog listed 4.2 from 237 reviews and identified the reviews as Google-sourced.',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Coffee cup on a table in a warm cafe setting',
  },
  {
    id: 'the-coffee-bean-tea-leaf-klang',
    name: 'The Coffee Bean & Tea Leaf',
    city: 'Klang, Selangor',
    area: 'Bandar Bukit Raja',
    rating: 4.3,
    reviewCount: 248,
    vibe: 'Reliable chain stop',
    style: 'Espresso drinks and tea',
    categories: ['Work-friendly', 'Open late'],
    openingHours: 'Check live hours',
    bestFor: 'A predictable mall-area coffee stop with long opening hours.',
    note: 'Included as a reliable benchmark, even though it is less artisan than the independent-style cafes.',
    mapUrl: 'https://www.google.com/maps/search/The+Coffee+Bean+Tea+Leaf+Bandar+Bukit+Raja+Klang',
    lastChecked: '12 Aug 2026',
    sourceName: 'CafeKL listing',
    sourceUrl: 'https://www.cafekl.my/cafes/the-coffee-bean-and-tea-leaf-klang',
    sourceNote: 'CafeKL listed a 4.3 community rating from 248 reviews for the Klang branch.',
    imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Coffee and cafe table setup',
  },
  {
    id: 'manual-artisanal-coffee',
    name: 'Manual Artisanal Coffee',
    city: 'Klang, Selangor',
    area: 'Bandar Bukit Raja',
    rating: 4.2,
    reviewCount: 266,
    vibe: 'Artisanal cafe',
    style: 'Cappuccino, latte and brunch',
    categories: ['Specialty coffee', 'Brunch', 'Work-friendly'],
    openingHours: 'Check live hours',
    bestFor: 'Coffee lovers who want a more cafe-forward Klang stop with food and desserts.',
    note: 'The artisan positioning fits this guide, but the score stays honest against the listed review data.',
    mapUrl: 'https://www.google.com/maps/search/Manual+Artisanal+Coffee+Bandar+Bukit+Raja+Klang',
    lastChecked: '12 Aug 2026',
    sourceName: 'Wanderlog listing snapshot',
    sourceUrl: 'https://wanderlog.com/place/details/6662002/manual-artisanal-coffee',
    sourceNote: 'Wanderlog listed 4.2 from 266 reviews for the Bandar Bukit Raja address.',
    imageUrl: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Warm cafe interior with coffee service counter',
  },
  {
    id: 'koup-coffee-taman-sri-andalas',
    name: 'KOUP! Coffee',
    city: 'Klang, Selangor',
    area: 'Taman Sri Andalas',
    rating: 4.8,
    reviewCount: 79,
    vibe: 'Small specialty stop',
    style: 'Coffee and quick bites',
    categories: ['Specialty coffee', 'Chill'],
    openingHours: 'Check live hours',
    bestFor: 'A smaller Klang coffee stop where rating is high but the review base is still modest.',
    note: 'High rating lifts it, while the formula keeps the smaller review count in perspective.',
    mapUrl: 'https://www.google.com/maps/search/KOUP+Coffee+Taman+Sri+Andalas+Klang',
    lastChecked: '12 Aug 2026',
    sourceName: 'Top-Rated.Online listing',
    sourceUrl: 'https://www.top-rated.online/cities/Klang%2BMunicipal%2BCouncil/place/p/10185760/KOUP%21%2BCoffee',
    sourceNote: 'Top-Rated.Online listed 4.8 from 79 reviews for Taman Sri Andalas.',
    imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Iced coffee served in a glass',
  },
  {
    id: 'cafe-dudok-taman-berkeley',
    name: 'CAFE DUDOK',
    city: 'Klang, Selangor',
    area: 'Taman Berkeley',
    rating: 4.3,
    reviewCount: 36,
    vibe: 'Neighbourhood cafe',
    style: 'Cafe food and coffee',
    categories: ['Brunch', 'Chill', 'Work-friendly'],
    openingHours: 'Check live hours',
    bestFor: 'A lower-volume neighbourhood option to compare against Klang cafe staples.',
    note: 'Kept lower in the ranking because the public review count is smaller than the stronger proof picks.',
    mapUrl: 'https://www.google.com/maps/search/CAFE+DUDOK+Taman+Berkeley+Klang',
    lastChecked: '12 Aug 2026',
    sourceName: 'Top-Rated.Online listing',
    sourceUrl: 'https://www.top-rated.online/cities/Klang%2BMunicipal%2BCouncil/place/p/14113753/CAFE%2BDUDOK',
    sourceNote: 'Top-Rated.Online listed 4.3 from 36 reviews for Taman Berkeley.',
    imageUrl: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Warm cafe interior with coffee service counter',
  },
]

const areas = ['Bandar Bukit Raja', 'Bandar Botanik', 'Klang', 'Taman Berkeley', 'Taman Sri Andalas']
const minimumRatings = [0, 4, 4.2, 4.4, 4.6, 4.8]
const minimumReviewCounts = [0, 50, 100, 200, 300]
const locations = [
  { id: 'klang-selangor', label: 'Klang, Selangor' },
]

function getTrustScore(cafe) {
  return cafe.rating * Math.log10(cafe.reviewCount + 1)
}

function enrichCafe(cafe, index) {
  return {
    ...cafe,
    rank: index + 1,
    score: getTrustScore(cafe).toFixed(1),
  }
}

function getRankedCafes(cafeList) {
  return [...cafeList]
    .sort((a, b) => getTrustScore(b) - getTrustScore(a))
    .map(enrichCafe)
}

function getTopCafes(cafeList, filters = {}, limit = 3) {
  return getRankedCafes(cafeList)
    .filter((cafe) => !filters.area || cafe.area === filters.area)
    .filter((cafe) => !filters.vibe || cafe.vibe === filters.vibe)
    .filter((cafe) => !filters.style || cafe.style === filters.style)
    .filter((cafe) => !filters.minRating || cafe.rating >= filters.minRating)
    .filter((cafe) => !filters.minReviews || cafe.reviewCount >= filters.minReviews)
    .slice(0, limit)
}

const homeCategories = [
  { label: 'Specialty coffee', icon: '◉' },
  { label: 'Brunch', icon: '🥞' },
  { label: 'Work-friendly', icon: '💻' },
  { label: 'Chill', icon: '☁' },
  { label: 'Open late', icon: '☾' },
]

function LocationSelector() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function handleDocumentClick(event) {
      if (!event.target.closest('.location-switcher')) setOpen(false)
    }

    function handleEscape(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('click', handleDocumentClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('click', handleDocumentClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div className="location-switcher">
      <button
        type="button"
        className="location-button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>📍 Klang, Selangor</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open ? (
        <div className="location-menu" role="menu" aria-label="Choose a location">
          <p>Choose a location</p>
          {locations.map((location) => (
            <button
              key={location.id}
              type="button"
              className="location-option"
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              📍 {location.label}
            </button>
          ))}
          <p className="location-note">More locations coming soon.</p>
        </div>
      ) : null}
    </div>
  )
}

function PixelMascot({ message = 'Jom lepak?', variant = 'barista-a', label = 'Pixel mascot' }) {
  const isPet = variant === 'cat' || variant === 'dog'

  return (
    <div className={`mascot-card ${isPet ? 'pet-card' : ''}`} aria-label={`${label} says ${message}`}>
      <div className={`pixel-mascot pixel-${variant}`} aria-hidden="true">
        {isPet ? (
          <>
            <span className="pet-ear left" />
            <span className="pet-ear right" />
            <span className="pet-head" />
            <span className="pet-eye left" />
            <span className="pet-eye right" />
            <span className="pet-nose" />
            <span className="pet-body" />
            <span className="pet-tail" />
            <span className="pet-cup" />
          </>
        ) : (
          <>
            <span className="pixel-head" />
            <span className="pixel-hair" />
            <span className="pixel-eye left" />
            <span className="pixel-eye right" />
            <span className="pixel-body" />
            <span className="pixel-apron" />
            <span className="pixel-cup" />
            <span className="pixel-steam steam-one" />
            <span className="pixel-steam steam-two" />
          </>
        )}
      </div>
      <p>{message}</p>
    </div>
  )
}

function MascotDuo() {
  return (
    <div className="mascot-duo" aria-label="Two pixel baristas">
      <PixelMascot message="Jom ngopi?" variant="barista-a" label="Pixel barista" />
      <PixelMascot message="Order dulu." variant="barista-b" label="Pixel barista" />
    </div>
  )
}

function PetMascots() {
  return (
    <div className="mascot-duo pet-duo" aria-label="Pixel cat and dog mascots">
      <PixelMascot message="Cat says: kopi?" variant="cat" label="Pixel cat" />
      <PixelMascot message="Dog says: jom." variant="dog" label="Pixel dog" />
    </div>
  )
}

function SiteNav({ route, setRoute }) {
  const links = [
    ['/', 'Home'],
    ['/rankings', 'Rankings'],
    ['/areas', 'Areas'],
    ['/about', 'About'],
  ]

  return (
    <header className="site-nav">
      <div className="site-branding">
        <a className="brand-mark" href="/" onClick={(event) => { event.preventDefault(); setRoute('/') }}>
          <span className="pixel-emblem" aria-hidden="true">
            <i className="emblem-sky" />
            <i className="emblem-bridge" />
            <i className="emblem-river" />
            <i className="emblem-cup" />
          </span>
          Coffee Atlas
        </a>
      </div>
      <nav aria-label="Main navigation">
        {links.map(([href, label]) => (
          <a
            href={href}
            key={href}
            aria-current={route === href ? 'page' : undefined}
            onClick={(event) => { event.preventDefault(); setRoute(href) }}
          >
            {label}
          </a>
        ))}
        <LocationSelector />
      </nav>
    </header>
  )
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  )
}

function CafeCard({ cafe, compact = false }) {
  return (
    <article className={compact ? 'cafe-card compact' : 'cafe-card'}>
      {!compact ? (
        <a className="card-visual-link" href={cafe.mapUrl} target="_blank" rel="noreferrer" aria-label={`Open map for ${cafe.name}`}>
          <img className="card-image" src={cafe.imageUrl} alt={cafe.imageAlt} />
        </a>
      ) : null}
      <div className="card-content">
        <div className="card-topline">
          <span className="rank-badge">#{cafe.rank}</span>
          <span className="area-pill">{cafe.area}</span>
        </div>
        <h3>
          <a className="card-title-link" href={cafe.mapUrl} target="_blank" rel="noreferrer">
            {cafe.name}
          </a>
        </h3>
        <p className="rating-line">★ {cafe.rating.toFixed(1)} · {cafe.reviewCount.toLocaleString()} reviews</p>
        {!compact ? (
          <>
            <p className="best-for">{cafe.bestFor}</p>
            <p className="micro-note">{cafe.vibe} · {cafe.style}</p>
          </>
        ) : null}
        <p className="source-note">
          <span>Last checked: {cafe.lastChecked}</span>
          <span>
            Source:{' '}
            <a href={cafe.sourceUrl} target="_blank" rel="noreferrer">
              {cafe.sourceName}
            </a>
          </span>
          {!compact ? <span>{cafe.sourceNote}</span> : null}
        </p>
        <a className="map-link" href={cafe.mapUrl} target="_blank" rel="noreferrer">
          View on map →
        </a>
      </div>
    </article>
  )
}

function AreaCard({ area, cafeList, goRankings }) {
  const top = getTopCafes(cafeList, { area }, 3)

  return (
    <article className="area-card">
      <div>
        <p className="eyebrow">{area}</p>
        <h3>Top picks around here</h3>
      </div>
      <ol className="area-list">
        {top.map((cafe) => (
          <li key={cafe.id}>
            <span>{String(cafe.rank).padStart(2, '0')}</span>
            <strong>{cafe.name}</strong>
            <em>★ {cafe.rating.toFixed(1)}</em>
          </li>
        ))}
      </ol>
      <button type="button" className="text-link" onClick={() => goRankings(area)}>
        See all cafes →
      </button>
    </article>
  )
}

function HomePage({ setRoute }) {
  const [selectedCategory, setSelectedCategory] = useState('All cafés')
  const ranked = getTopCafes(cafes, {}, cafes.length)
  const previewCafes = selectedCategory === 'All cafés'
    ? ranked.slice(0, 3)
    : ranked.filter((cafe) => cafe.categories?.includes(selectedCategory))
  const heroCafe = ranked[0] ?? cafes[0]

  return (
    <>
      <section className="hero-section home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">Find your next coffee.</h1>
          <p className="hero-promise">Discover cafés, coffee, and places worth knowing — wherever you are.</p>
          <button className="primary-action" type="button" onClick={() => setRoute('/rankings')}>Explore cafés →</button>
        </div>
        <div className="hero-visual" aria-label="Featured coffee image">
          <img src={heroCafe.imageUrl} alt={heroCafe.imageAlt} />
          <div className="hero-visual-caption">
            <span>Current sample location</span>
            <strong>Klang, Selangor</strong>
            <p>A coffee-first guide that can grow with more cities later.</p>
          </div>
        </div>
      </section>
      <section className="home-section home-intents">
        <SectionHeading eyebrow="Local Picks" title="What kind of coffee day is it?" />
        <ul className="intent-list" aria-label="Coffee guide categories">
          <li>
            <button
              type="button"
              className={`intent-chip${selectedCategory === 'All cafés' ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory('All cafés')}
              aria-pressed={selectedCategory === 'All cafés'}
            >
              <span className="intent-icon">☕</span>
              <span>All cafés</span>
            </button>
          </li>
          {homeCategories.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                className={`intent-chip${selectedCategory === item.label ? ' is-active' : ''}`}
                onClick={() => setSelectedCategory(item.label)}
                aria-pressed={selectedCategory === item.label}
              >
                <span className="intent-icon" aria-hidden="true">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className="home-section home-picks">
        <SectionHeading eyebrow="Start Here" title="Coffee worth checking out.">
          Three strong picks from the current sample set. Straight to the point.
        </SectionHeading>
        {previewCafes.length > 0 ? (
          <div className="coffee-grid preview-grid">
            {previewCafes.slice(0, 3).map((cafe) => <CafeCard cafe={cafe} key={cafe.id} compact />)}
          </div>
        ) : (
          <div className="empty-state" role="status" aria-live="polite">
            <h3>No cafés match that pick yet.</h3>
            <p>Try another category or switch back to All cafés to see the full sample.</p>
            <button type="button" className="text-link" onClick={() => setSelectedCategory('All cafés')}>
              Show all cafés →
            </button>
          </div>
        )}
      </section>
    </>
  )
}

function RankingsPage({ initialArea }) {
  const [area, setArea] = useState(initialArea ?? '')
  const [minRating, setMinRating] = useState(0)
  const [minReviews, setMinReviews] = useState(0)
  const ranked = getTopCafes(cafes, { area, minRating, minReviews }, cafes.length)
  const resultLabel = `${ranked.length} café${ranked.length === 1 ? '' : 's'} worth checking out`

  function resetFilters() {
    setArea('')
    setMinRating(0)
    setMinReviews(0)
  }

  return (
    <section className="content-card">
      <SectionHeading eyebrow="Rankings" title="Where are we lepak-ing?">
        See which cafés are getting the most attention around Klang.
      </SectionHeading>
      <div className="filter-panel rankings-filters" aria-label="Rankings filters">
        <span className="filter-legend">Filter by</span>
        <div className="filter-row">
          <label className="filter-control primary-filter">
            <span>Area</span>
            <select value={area} onChange={(event) => setArea(event.target.value)}>
              <option value="">All Klang areas</option>
              {areas.map((item) => <option value={item} key={item}>{item}</option>)}
            </select>
          </label>
          <label className="filter-control">
            <span>Minimum rating</span>
            <select value={minRating} onChange={(event) => setMinRating(Number(event.target.value))}>
              {minimumRatings.map((value) => <option value={value} key={value}>{value ? `${value}+` : 'No preference'}</option>)}
            </select>
          </label>
          <label className="filter-control">
            <span>Minimum reviews</span>
            <select value={minReviews} onChange={(event) => setMinReviews(Number(event.target.value))}>
              {minimumReviewCounts.map((value) => <option value={value} key={value}>{value ? `${value}+` : 'No preference'}</option>)}
            </select>
          </label>
          <button type="button" className="filter-reset" onClick={resetFilters}>
            Reset
          </button>
        </div>
      </div>
      <p className="result-count" aria-live="polite">{resultLabel}</p>
      <div className="coffee-grid">
        {ranked.map((cafe) => <CafeCard cafe={cafe} key={cafe.id} />)}
      </div>
    </section>
  )
}

function AreasPage({ setRoute, setInitialArea }) {
  function goRankings(area) {
    setInitialArea(area)
    setRoute('/rankings')
  }

  return (
    <section className="content-card">
      <SectionHeading eyebrow="Areas" title="Pick coffee by neighbourhood.">
        Bandar Bukit Raja, Bandar Botanik, Klang, Taman Berkeley and Taman Sri Andalas.
      </SectionHeading>
      <div className="area-grid">
        {areas.map((area) => <AreaCard area={area} cafeList={cafes} goRankings={goRankings} key={area} />)}
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="content-card about-page">
      <SectionHeading eyebrow="About" title="A small guide for coffee days.">
        Coffee Atlas is a coffee-first discovery prototype. Klang is just the first sample location.
      </SectionHeading>
      <div className="about-grid">
        <div className="about-copy">
          <h3>How ranking works</h3>
          <p>We use rating and review count together: <code>rating * log10(review count + 1)</code>. This keeps tiny five-star samples from overpowering cafes with stronger review volume.</p>
          <h3>Source note</h3>
          <p>Ratings and review counts should be manually checked from public listings and updated with a last-checked date. Images are decorative, not confirmed photos of each cafe.</p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [route, setRoute] = useState(window.location.pathname)
  const [initialArea, setInitialArea] = useState('')

  useEffect(() => {
    const titles = {
      '/': 'Coffee Atlas',
      '/rankings': 'Rankings · Coffee Atlas',
      '/areas': 'Areas · Coffee Atlas',
      '/about': 'About · Coffee Atlas',
    }

    document.title = titles[route] ?? 'Coffee Atlas'
  }, [route])

  useEffect(() => {
    function handlePopState() {
      setRoute(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(nextRoute) {
    window.history.pushState(null, '', nextRoute)
    setRoute(nextRoute)
  }

  let page = <HomePage setRoute={navigate} />
  if (route === '/rankings') page = <RankingsPage initialArea={initialArea} />
  if (route === '/areas') page = <AreasPage setRoute={navigate} setInitialArea={setInitialArea} />
  if (route === '/about') page = <AboutPage />

  return (
    <div className="app-shell">
      <SiteNav route={route} setRoute={navigate} />
      <main>{page}</main>
      <footer className="site-footer">
        <p>Coffee Atlas. Check opening hours before heading out.</p>
      </footer>
    </div>
  )
}
