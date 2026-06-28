export const CITIES = {
  London:       { flag: '🇬🇧', color: '#2B4C7E' },
  Bath:         { flag: '🇬🇧', color: '#2B4C7E', dayTrip: true },
  Edinburgh:    { flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', color: '#3D6B4F' },
  Highlands:    { flag: '🏔', color: '#3D6B4F', dayTrip: true },
  Antwerp:      { flag: '🇧🇪', color: '#7B3F6E' },
  Tomorrowland: { flag: '🎪', color: '#7B3F6E', dayTrip: true },
  Ghent:        { flag: '🇧🇪', color: '#9B5E2A' },
  Bruges:       { flag: '🇧🇪', color: '#9B5E2A', dayTrip: true },
  Brussels:     { flag: '🇧🇪', color: '#9B5E2A', dayTrip: true },
  Sydney:       { flag: '🦘', color: '#1A1A1A', dayTrip: true },
  'Hong Kong':  { flag: '🇭🇰', color: '#1A1A1A', dayTrip: true },
}

export const NAV_CITIES = ['London', 'Edinburgh', 'Antwerp', 'Ghent']

export const DAY_TRIPS = {
  London:    ['Bath'],
  Edinburgh: ['Highlands'],
  Antwerp:   ['Tomorrowland'],
  Ghent:     ['Bruges'],
}

export const CITY_ALIASES = {
  'London / EDI': 'Edinburgh',
  'Brussels':     'Antwerp',
}
