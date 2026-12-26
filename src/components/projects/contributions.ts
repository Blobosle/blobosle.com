export interface Contribution {
  date: string
  count?: number
  contributionCount?: number
}

type Week = Array<Contribution | null>

export function buildWeeks(days: Contribution[]) {
  const weeks: Week[] = []
  let week: Week = []
  let previousWeekday = 7

  // GitHub returns ISO calendar dates. Group them in UTC with Sunday at the top.
  for (const day of days.toSorted((a, b) => a.date.localeCompare(b.date))) {
    const weekday = new Date(day.date).getUTCDay()
    if (weekday <= previousWeekday) {
      week = Array<Contribution | null>(7).fill(null)
      weeks.push(week)
    }
    week[weekday] = day
    previousWeekday = weekday
  }

  return weeks
}

export function tileColor(count: number) {
  if (count >= 20) return 'bg-blue-950 border-blue-950'
  if (count >= 10) return 'bg-blue-900 border-blue-950'
  if (count >= 5) return 'bg-blue-800/80 border-blue-900'
  if (count >= 1) return 'bg-blue-700/50 border-blue-800/60'
  return 'bg-stone-100/90 border-stone-200'
}
