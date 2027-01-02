/// <reference lib="es2023.array" />
export type DayRequest = { date: string; locale: string; timeZone: string }
type Lunar = { day: number; month: number; year: number; isLeapMonth: boolean }
export type FormatCalendarDay = (request: DayRequest) => {
  date: string
  label: string
  lunar: Lunar
}

export function calendarDay(request: DayRequest, formatCalendarDay?: FormatCalendarDay) {
  if (!formatCalendarDay) return null
  try {
    const { date, locale, timeZone } = request
    const result = formatCalendarDay({ date, locale, timeZone })
    if (result.date !== request.date || typeof result.label !== 'string' || !result.label.trim()) return null
    const { day, month, year, isLeapMonth } = result.lunar
    if (!Number.isInteger(day) || day < 1 || day > 30 ||
        !Number.isInteger(month) || month < 1 || month > 12 ||
        !Number.isSafeInteger(year) || year < 1 || year > 9999 || typeof isLeapMonth !== 'boolean') return null
    return { date, label: result.label, lunar: { day, month, year, isLeapMonth } }
  } catch {
    return null
  }
}

// A civil day has no offset. Only convert instants when resolving "today".
export function today(timeZone: string, instant = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(instant)
  return ['year', 'month', 'day'].map(key => parts.find(p => p.type === key)!.value).join('-')
}
