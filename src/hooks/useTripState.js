import { useMemo } from 'react'
import { computeTripState } from './tripState'
import data from '../data/itinerary.json'

export function useTripState(now = new Date()) {
  return useMemo(() => computeTripState(now, data), [now])
}
