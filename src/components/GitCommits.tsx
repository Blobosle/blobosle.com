import { memo, useEffect, useState } from 'react'
import { buildWeeks, tileColor, type Contribution } from './projects/contributions'

const dateOptions = {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
} as const
const labelDate = new Intl.DateTimeFormat(undefined, dateOptions)
const fullDate = new Intl.DateTimeFormat(undefined, { ...dateOptions, weekday: 'long' })

interface DayProps {
  day: Contribution
  firstRow: boolean
  username: string
}

function Day({ day, firstRow, username }: DayProps) {
  const count = day.count ?? day.contributionCount ?? 0
  const summary = `${count} commit${count === 1 ? '' : 's'}`

  return (
    <div className="group relative">
      <a
        href={`https://github.com/${username}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${summary} on ${fullDate.format(new Date(day.date))}`}
        className={`block size-6 rounded-md border shadow-sm transition-transform ease-out
                    hover:border-2 motion-safe:hover:scale-125 ${tileColor(count)}`}
      />
      {count > 0 && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-md border border-black
                      bg-white px-2 py-1 font-interlight text-xs whitespace-nowrap text-black opacity-0 shadow-lg
                      motion-safe:transition-opacity group-hover:opacity-100 group-focus-within:opacity-100
                      ${firstRow ? 'top-full mt-2' : 'bottom-full mb-2'}`}
        >
          {summary}
        </span>
      )}
    </div>
  )
}

interface GraphProps {
  username?: string
  year?: string | number
  setDisableCursorTrail?: (disabled: boolean) => void
}

function GitHubCommitGraph({
  username = 'Blobosle',
  year = 'last',
  setDisableCursorTrail,
}: GraphProps) {
  const [days, setDays] = useState<Contribution[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function load() {
      try {
        const url = `https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`
        const response = await fetch(url, { signal })
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        const { contributions } = await response.json()
        setDays(contributions)
        setError('')
      } catch (cause) {
        if (!signal.aborted) setError(cause instanceof Error ? cause.message : 'Request failed')
      }
    }

    load()
    return () => controller.abort()
  }, [username, year])

  if (error) return <p className="py-4 text-sm text-red-600">Failed to load GitHub contributions: {error}</p>
  if (!days?.length) return <div className="py-4" />

  return (
    <div className="mt-7 pt-12 pb-2">
      <div
        className="py-1"
        onMouseEnter={() => setDisableCursorTrail?.(true)}
        onMouseLeave={() => setDisableCursorTrail?.(false)}
      >
        <div dir="rtl" className="overflow-x-auto py-4">
          <div dir="ltr" className="flex w-max items-center gap-4 px-6">
            <span className="contribution-date rotate-180">{labelDate.format(new Date(days[0].date))}</span>
            <div className="flex gap-1">
              {buildWeeks(days).map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((day, index) => day
                    ? <Day key={day.date} day={day} firstRow={index === 0} username={username} />
                    : <div key={index} className="size-6" />
                  )}
                </div>
              ))}
            </div>
            <span className="contribution-date">{labelDate.format(new Date(days[days.length - 1].date))}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(GitHubCommitGraph)
