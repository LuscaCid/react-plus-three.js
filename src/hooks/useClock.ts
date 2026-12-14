import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'America/Bahia',
})

/** Local time in Salvador, refreshed on the minute. */
export function useClock(): string {
  const [now, setNow] = useState(() => formatter.format(new Date()))

  useEffect(() => {
    let timer: number
    const tick = () => {
      setNow(formatter.format(new Date()))
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    }
    timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    return () => window.clearTimeout(timer)
  }, [])

  return now
}
