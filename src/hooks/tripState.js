import { CITY_ALIASES } from '../cities'

const TRIP_START = '2026-07-11'
const TRIP_END   = '2026-08-01'

function toISO(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function timeToMins(str) {
  if (!str || !/^\d{1,2}:\d{2}$/.test(str)) return null
  const [h, m] = str.split(':').map(Number)
  return h * 60 + m
}

export function computeTripState(now, data) {
  const today = toISO(now)
  const currentMins = now.getHours() * 60 + now.getMinutes()

  if (today < TRIP_START) {
    const msPerDay = 1000 * 60 * 60 * 24
    const daysUntil = Math.ceil((new Date(TRIP_START) - now) / msPerDay)
    return { phase: 'pre', daysUntil }
  }

  if (today > TRIP_END) {
    return { phase: 'post' }
  }

  const todaySegments = data.days.filter(d => d.dateISO === today)

  // Current city = last segment for today (handles multi-city days like travel days)
  const currentSegment = todaySegments[todaySegments.length - 1]
    || data.days.find(d => d.dateISO >= today)
    || data.days[0]

  let currentCity = CITY_ALIASES[currentSegment.city] || currentSegment.city
  const dayNumber = currentSegment.dayNumber

  // Next activity: first activity across today's segments with time > now
  let nextActivity = null
  for (const seg of todaySegments) {
    for (const act of seg.activities) {
      const mins = timeToMins(act.time)
      if (mins === null) continue
      if (mins > currentMins) {
        if (!nextActivity || mins < timeToMins(nextActivity.time)) {
          nextActivity = act
        }
      }
    }
  }

  // Fallback: tomorrow's first timed activity
  if (!nextActivity) {
    const tomorrow = new Date(now)
    tomorrow.setDate(tomorrow.getDate() + 1)
    const tomorrowISO = toISO(tomorrow)
    const tomorrowSegs = data.days.filter(d => d.dateISO === tomorrowISO)
    for (const seg of tomorrowSegs) {
      const first = seg.activities.find(a => timeToMins(a.time) !== null)
      if (first) { nextActivity = { ...first, tomorrow: true }; break }
    }
  }

  const accommodation = data.accommodation
    .filter(a => a.city === currentCity)
    .sort((a, b) => (b.nights || 0) - (a.nights || 0))[0] || null

  return { phase: 'live', dayNumber, currentCity, todaySegments, nextActivity, accommodation }
}
