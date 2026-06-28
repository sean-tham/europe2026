import { Hero } from './components/Hero'
import { CityNav } from './components/CityNav'
import { CitySection } from './components/CitySection'
import { Essentials } from './components/Essentials'
import { NAV_CITIES, DAY_TRIPS } from './cities'

const ALL_SECTIONS = NAV_CITIES.flatMap(city => [city, ...(DAY_TRIPS[city] || [])])

// Test pre-trip state
const mockPre = { phase: 'pre', daysUntil: 13 }

// Test live state
const mockLive = {
  phase: 'live',
  dayNumber: 7,
  currentCity: 'Edinburgh',
  nextActivity: { title: '🎵 Jazz Festival Evening Show', time: '19:30', venue: 'Assembly Rooms' },
  accommodation: { property: "Rose St Flat – 'Perfect Haven'\n(Airbnb)", ref: 'HMZSBBS32K' },
}

export default function App() {
  return (
    <>
      <Hero tripState={mockLive} />
      <CityNav />
      <main className="content">
        {ALL_SECTIONS.map(city => (
          <CitySection key={city} cityName={city} />
        ))}
        <Essentials />
      </main>
    </>
  )
}
