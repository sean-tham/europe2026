import { CityNav } from './components/CityNav'
import { CitySection } from './components/CitySection'
import { NAV_CITIES, DAY_TRIPS } from './cities'

const ALL_SECTIONS = NAV_CITIES.flatMap(city => [city, ...(DAY_TRIPS[city] || [])])

export default function App() {
  return (
    <>
      <div style={{ height: 120, background: '#2B4C7E' }} />
      <CityNav />
      <main className="content">
        {ALL_SECTIONS.map(city => (
          <CitySection key={city} cityName={city} />
        ))}
      </main>
    </>
  )
}
