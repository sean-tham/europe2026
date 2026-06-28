import data from '../data/itinerary.json'

function copy(text) {
  navigator.clipboard?.writeText(text).catch(() => {})
}

export function Essentials() {
  const flights = data.flights.filter(f => f.type === '✈ Flight')
  const stays = data.accommodation.filter(
    a => a.ref && !a.ref.toLowerCase().includes('booking ref')
  )
  const pending = data.checklist.filter(i => !i.confirmed)

  return (
    <div className="essentials-section">
      <div className="essentials-heading">Trip Essentials</div>

      <div className="essential-card">
        <div className="essential-card-header">Flights</div>
        {flights.map((f, i) => {
          const from = f.from?.match(/\(([A-Z]+)\)/)?.[1] || f.from?.split(' ')[0]
          const to   = f.to?.match(/\(([A-Z]+)\)/)?.[1] || f.to?.split(' ')[0]
          return (
            <button
              key={i}
              className="essential-row tappable"
              onClick={() => copy(f.bookingRef || '')}
              title="Tap to copy booking ref"
            >
              <span className="essential-label">
                {from} → {to} · {f.dateLabel}
              </span>
              <span className="essential-value">
                {f.bookingRef}{f.seat ? ` · ${f.seat}` : ''}
              </span>
            </button>
          )
        })}
      </div>

      <div className="essential-card">
        <div className="essential-card-header">Accommodation</div>
        {stays.map((a, i) => (
          <button
            key={i}
            className="essential-row tappable"
            onClick={() => copy(a.pin || a.ref || '')}
            title="Tap to copy PIN or ref"
          >
            <span className="essential-label">
              {a.city} · {a.property?.split('\n')[0]}
            </span>
            <span className="essential-value">
              {a.ref}{a.pin ? ` · PIN ${a.pin}` : ''}
            </span>
          </button>
        ))}
      </div>

      {pending.length > 0 && (
        <div className="essential-card">
          <div className="essential-card-header">
            Still to book ({pending.length})
          </div>
          {pending.map((item, i) => (
            <div key={i} className="essential-row">
              <span className="essential-label">{item.what}</span>
              <span className="essential-value warn">⚠</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
