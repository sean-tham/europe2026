import { ActivityCard } from './ActivityCard'

export function DayBlock({ segment }) {
  const { dayNumber, dateLabel, activities } = segment
  return (
    <div className="day-block">
      <div className="day-header">
        <span className="day-number">Day {dayNumber}</span>
        <span className="day-date">{dateLabel}</span>
      </div>
      <div className="timeline">
        {activities.map((activity, i) => (
          <ActivityCard key={i} activity={activity} />
        ))}
      </div>
    </div>
  )
}
