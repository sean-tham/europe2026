import { useState } from 'react'

export function ActivityCard({ activity }) {
  const [expanded, setExpanded] = useState(false)
  const { time, title, venue, transport, bookingRef, details, tips } = activity

  const isFestivalDay = title.includes('TOMORROWLAND')
  const isConfirmed = bookingRef
    && !bookingRef.toLowerCase().includes('to book')
    && !bookingRef.toLowerCase().includes('add booking')
  const hasMeta = transport || details || tips

  return (
    <div className="activity">
      <div className="activity-time">{time || ''}</div>
      <div>
        <button
          className={`activity-body${hasMeta ? ' expandable' : ''}${isFestivalDay ? ' festival' : ''}`}
          style={isFestivalDay ? { borderLeftColor: '#7B3F6E' } : undefined}
          onClick={() => hasMeta && setExpanded(e => !e)}
          aria-expanded={hasMeta ? expanded : undefined}
        >
          <div className="activity-title">{title}</div>
          {venue && <div className="activity-venue">{venue}</div>}
          {bookingRef && (
            <div className="activity-tags">
              {isConfirmed
                ? <span className="tag booked">✓ {bookingRef}</span>
                : <span className="tag pending">⚠ {bookingRef}</span>
              }
            </div>
          )}
        </button>

        {expanded && hasMeta && (
          <div className="activity-detail">
            {transport && <div><strong>Transport:</strong> {transport}</div>}
            {details && <div><strong>Details:</strong> {details}</div>}
            {tips && <div><strong>Tips:</strong> {tips}</div>}
            {venue && (
              <a
                className="maps-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
