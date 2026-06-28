import { ActivityCard } from './components/ActivityCard'

const sample = {
  time: '14:00',
  title: '🏛 British Museum – Guided Highlights Tour',
  venue: 'Great Russell St, Bloomsbury',
  transport: 'Tube to Holborn',
  bookingRef: 'HMNXHHAY55',
  tips: 'Pre-book online — skip queues',
}

export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <div className="timeline">
        <ActivityCard activity={sample} />
        <ActivityCard activity={{ time: '19:00', title: '🎭 The Play That Goes Wrong', venue: 'Duchess Theatre' }} />
      </div>
    </div>
  )
}
