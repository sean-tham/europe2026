import { useTripState } from './hooks/useTripState'
import { Hero } from './components/Hero'
import { CityNav } from './components/CityNav'
import { CitySection } from './components/CitySection'
import { Essentials } from './components/Essentials'
import { NAV_CITIES, DAY_TRIPS } from './cities'

const ALL_SECTIONS = NAV_CITIES.flatMap(city => [city, ...(DAY_TRIPS[city] || [])])

export default function App() {
  const tripState = useTripState()
  return (
    <>
      <Hero tripState={tripState} />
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
