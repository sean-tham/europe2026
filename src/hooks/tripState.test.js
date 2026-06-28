import { describe, it, expect } from 'vitest'
import { computeTripState } from './tripState'
import itineraryData from '../data/itinerary.json'

describe('computeTripState', () => {
  it('returns pre phase before trip start', () => {
    const now = new Date('2026-07-01T10:00:00')
    const state = computeTripState(now, itineraryData)
    expect(state.phase).toBe('pre')
    expect(state.daysUntil).toBe(10)
  })

  it('returns live phase on first day in London', () => {
    const now = new Date('2026-07-12T10:00:00')
    const state = computeTripState(now, itineraryData)
    expect(state.phase).toBe('live')
    expect(state.currentCity).toBe('London')
    expect(state.dayNumber).toBe(1)
  })

  it('finds next activity by current time', () => {
    // 2026-07-12 Day 1 London: activities at 06:20, 12:00, 14:00, 19:00
    // at 13:00 the next activity should be 14:00 British Museum
    const now = new Date('2026-07-12T13:00:00')
    const state = computeTripState(now, itineraryData)
    expect(state.phase).toBe('live')
    expect(state.nextActivity?.title).toMatch(/British Museum/)
  })

  it('falls back to tomorrow when all activities done for the day', () => {
    const now = new Date('2026-07-12T22:00:00')
    const state = computeTripState(now, itineraryData)
    expect(state.nextActivity?.tomorrow).toBe(true)
  })

  it('returns post phase after trip end', () => {
    const now = new Date('2026-08-05T10:00:00')
    const state = computeTripState(now, itineraryData)
    expect(state.phase).toBe('post')
  })
})
