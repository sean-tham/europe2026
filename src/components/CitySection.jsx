import { CITIES } from '../cities'
import { DayBlock } from './DayBlock'
import data from '../data/itinerary.json'

export function CitySection({ cityName }) {
  const meta = CITIES[cityName] || { flag: '', color: '#1A1A1A' }
  const segments = data.days.filter(d => d.city === cityName)
  const accommodation = data.accommodation.find(a => a.city === cityName)

  if (segments.length === 0) return null

  const firstDate = segments[0].dateLabel
  const lastDate  = segments[segments.length - 1].dateLabel
  const nights    = accommodation?.nights

  const subtitle = [
    `${firstDate}–${lastDate}`,
    nights ? `${nights} nights` : null,
  ].filter(Boolean).join(' · ')

  return (
    <section className="city-section" id={cityName.toLowerCase()}>
      <div className="city-header">
        <div className="city-dot" style={{ background: meta.color }} />
        <div className="city-name" style={{ color: meta.color }}>
          {meta.flag} {cityName}
        </div>
        <div className="city-nights">{subtitle}</div>
      </div>
      {segments.map((seg, i) => (
        <DayBlock key={i} segment={seg} />
      ))}
    </section>
  )
}
