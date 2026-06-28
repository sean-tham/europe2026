import { useEffect, useState } from 'react'
import { CITIES, NAV_CITIES, DAY_TRIPS } from '../cities'

export function CityNav() {
  const [active, setActive] = useState(NAV_CITIES[0])

  useEffect(() => {
    const ids = NAV_CITIES.map(c => c.toLowerCase())
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      entries => {
        // Find the topmost visible section
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          const city = NAV_CITIES.find(
            c => c.toLowerCase() === visible[0].target.id
          )
          if (city) setActive(city)
        }
      },
      { threshold: 0.15, rootMargin: '-60px 0px -40% 0px' }
    )

    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="city-nav">
      {NAV_CITIES.map(city => (
        <span key={city} style={{ display: 'contents' }}>
          <a
            href={`#${city.toLowerCase()}`}
            className={active === city ? 'active' : ''}
          >
            <span className="nav-flag">{CITIES[city].flag}</span>
            {city}
          </a>
          {(DAY_TRIPS[city] || []).map(trip => (
            <a key={trip} href={`#${trip.toLowerCase()}`} className="day-trip-link">
              {trip} ↗
            </a>
          ))}
        </span>
      ))}
    </nav>
  )
}
