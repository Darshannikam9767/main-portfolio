import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const LEVEL_CLASSES = [
  'bg-white/10 hover:bg-white/25',
  'bg-gold/30 hover:bg-gold/45',
  'bg-gold/55 hover:bg-gold/70',
  'bg-gold/80 hover:bg-gold/95',
  'bg-gold hover:brightness-110',
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/**
 * Live GitHub contribution graph fetched directly from the public GitHub contributions API.
 */
const GitHubContributions = ({ username = 'Darshannikam9767' }) => {
  const [contributions, setContributions] = useState([])
  const [total, setTotal] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const [hoveredDay, setHoveredDay] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    const fetchContributions = async () => {
      try {
        setStatus('loading')
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal }
        )

        if (!res.ok) throw new Error(`HTTP ${res.status}`)

        const data = await res.json()
        const list = Array.isArray(data?.contributions) ? data.contributions : []
        setContributions(list)

        const lastYearTotal =
          typeof data?.total?.lastYear === 'number'
            ? data.total.lastYear
            : list.reduce((sum, day) => sum + (day.count || 0), 0)

        setTotal(lastYearTotal)
        setStatus('ready')
      } catch (err) {
        if (err.name !== 'AbortError') {
          setStatus('error')
        }
      }
    }

    fetchContributions()
    return () => controller.abort()
  }, [username])

  const { weeks, monthLabels } = useMemo(() => {
    if (!contributions.length) return { weeks: [], monthLabels: [] }

    const firstDate = new Date(`${contributions[0].date}T00:00:00`)
    const leadingEmptyDays = firstDate.getDay()
    const padded = [...Array(leadingEmptyDays).fill(null), ...contributions]

    const groupedWeeks = []
    for (let i = 0; i < padded.length; i += 7) {
      groupedWeeks.push(padded.slice(i, i + 7))
    }

    const labels = []
    let lastMonth = -1
    groupedWeeks.forEach((week, weekIndex) => {
      const firstValidDay = week.find(Boolean)
      if (!firstValidDay) return
      const month = new Date(`${firstValidDay.date}T00:00:00`).getMonth()
      if (month !== lastMonth) {
        const prev = labels[labels.length - 1]
        if (prev && weekIndex - prev.weekIndex < 3) {
          // Drop the tiny partial leading month so adjacent labels never overlap
          labels[labels.length - 1] = { weekIndex, label: MONTHS[month] }
        } else {
          labels.push({ weekIndex, label: MONTHS[month] })
        }
        lastMonth = month
      }
    })

    return { weeks: groupedWeeks, monthLabels: labels }
  }, [contributions])

  const formatDate = (dateStr) => {
    const date = new Date(`${dateStr}T00:00:00`)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className="mx-6 mb-16 rounded-3xl border border-white/15 bg-white/[0.03] p-6 text-white [transform:translateZ(0)] sm:mx-10 sm:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-light tracking-[0.35rem] text-gold uppercase">
            Live GitHub Activity
          </p>
          <h3 className="mt-2 text-2xl font-light tracking-wide text-white sm:text-3xl">
            {status === 'ready' && total !== null
              ? `${total.toLocaleString()} Contributions in the Last Year`
              : 'Contribution Graph'}
          </h3>
        </div>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-light tracking-[0.2rem] text-white/80 uppercase transition-colors duration-200 hover:border-gold hover:text-gold"
        >
          @{username}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      {/* Graph Body */}
      {status === 'loading' && (
        <div className="h-32 w-full animate-pulse rounded-xl bg-white/5" />
      )}

      {status === 'error' && (
        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-5 text-sm font-light text-white/60 sm:flex-row sm:items-center">
          <p>Unable to load live GitHub contributions right now.</p>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.2rem] text-gold uppercase hover:underline"
          >
            View on GitHub →
          </a>
        </div>
      )}

      {status === 'ready' && weeks.length > 0 && (
        <div>
          <div className="overflow-x-auto pb-2">
            <div className="inline-flex min-w-full flex-col gap-1.5">
              {/* Month Labels */}
              <div className="relative mb-1 h-4 text-[10px] font-light tracking-wider text-white/45 uppercase">
                {monthLabels.map(({ weekIndex, label }) => (
                  <span
                    key={`${label}-${weekIndex}`}
                    className="absolute top-0"
                    style={{ left: `${weekIndex * 14}px` }}
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Contribution Grid */}
              <div className="flex gap-[3px]">
                {weeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-[3px]">
                    {Array.from({ length: 7 }).map((_, dayIdx) => {
                      const day = week[dayIdx]
                      if (!day) {
                        return <span key={dayIdx} className="h-[11px] w-[11px]" />
                      }

                      const level = Math.min(Math.max(day.level || 0, 0), 4)
                      const label = `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${formatDate(day.date)}`

                      return (
                        <button
                          key={day.date}
                          type="button"
                          aria-label={label}
                          title={label}
                          onMouseEnter={() => setHoveredDay(day)}
                          onFocus={() => setHoveredDay(day)}
                          className={`h-[11px] w-[11px] rounded-[2px] transition-colors duration-150 ${LEVEL_CLASSES[level]}`}
                        />
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer: Active Tooltip + Legend */}
          <div className="mt-4 flex flex-col justify-between gap-3 border-t border-white/10 pt-4 text-xs font-light text-white/55 sm:flex-row sm:items-center">
            <span>
              {hoveredDay
                ? `${hoveredDay.count} ${hoveredDay.count === 1 ? 'contribution' : 'contributions'} on ${formatDate(hoveredDay.date)}`
                : 'Hover any square to inspect daily activity'}
            </span>

            <div className="flex items-center gap-1.5 text-[11px]">
              <span>Less</span>
              {LEVEL_CLASSES.map((cls, idx) => (
                <span
                  key={idx}
                  className={`inline-block h-[10px] w-[10px] rounded-[2px] ${cls.split(' ')[0]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GitHubContributions
