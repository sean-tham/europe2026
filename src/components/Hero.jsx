import { CITIES, CITY_ALIASES } from '../cities'
import data from '../data/itinerary.json'

const TOTAL_DAYS = 21

export function Hero({ tripState }) {
  const { phase } = tripState

  if (phase === 'pre') {
    const { daysUntil } = tripState
    const depart = data.flights.find(f => f.from?.includes('SYD') && f.type === '✈ Flight')
    return (
      <div className="hero" style={{ background: CITIES.London.color }}>
        <div className="hero-eyebrow">{data.meta.subtitle}</div>
        <div className="hero-title">{daysUntil} days<br />to London</div>
        <div className="hero-subtitle">
          Departing {depart?.dateLabel} · {depart?.carrier}
        </div>
        {depart && (
          <div className="hero-next">
            <span className="hero-next-label">First flight</span>
            <div className="hero-next-activity">✈ {depart.from} → {depart.to}</div>
            <div className="hero-next-time">
              Departs {depart.departs} · Seat {depart.seat}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (phase === 'post') {
    const visited = [...new Set(
      data.days
        .map(d => CITY_ALIASES[d.city] || d.city)
        .filter(c => !['Sydney', 'Hong Kong'].includes(c))
    )]
    return (
      <div className="hero" style={{ background: '#1A1A1A' }}>
        <div className="hero-eyebrow">{data.meta.subtitle}</div>
        <div className="hero-title">What a trip.</div>
        <div className="hero-subtitle">{visited.join(' · ')}</div>
      </div>
    )
  }

  // Live
  const { dayNumber, currentCity, nextActivity, accommodation } = tripState
  const cityMeta = CITIES[currentCity] || CITIES.London
  const progress = Math.round((dayNumber / TOTAL_DAYS) * 100)
  const propertyName = accommodation?.property?.split('\n')[0] || ''

  return (
    <div className="hero" style={{ background: cityMeta.color }}>
      <div className="hero-eyebrow">{data.meta.subtitle}</div>
      <div className="hero-title">Day {dayNumber}<br />in {currentCity}</div>
      <div className="hero-subtitle">
        {propertyName}{accommodation?.ref ? ` · ${accommodation.ref}` : ''}
      </div>
      {nextActivity && (
        <div className="hero-next">
          <span className="hero-next-label">
            {nextActivity.tomorrow ? 'Tomorrow' : 'Next up'}
          </span>
          <div className="hero-next-activity">{nextActivity.title}</div>
          {nextActivity.time && !nextActivity.tomorrow && (
            <div className="hero-next-time">
              {nextActivity.time}
              {nextActivity.venue ? ` · ${nextActivity.venue}` : ''}
            </div>
          )}
        </div>
      )}
      <div className="hero-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-label">Day {dayNumber} of {TOTAL_DAYS}</div>
      </div>
    </div>
  )
}
