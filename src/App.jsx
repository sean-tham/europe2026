import { DayBlock } from './components/DayBlock'
import data from './data/itinerary.json'

export default function App() {
  const londonDay1 = data.days.find(d => d.dayNumber === 1 && d.city === 'London')
  return (
    <div style={{ padding: 16 }}>
      <DayBlock segment={londonDay1} />
    </div>
  )
}
