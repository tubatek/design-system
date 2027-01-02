import { months } from "./months.js";
export interface CalendarOptions {
  locale: string;
  timeZone: string;
}
export interface CalendarDay extends CalendarOptions {
  date: string;
}
export interface CalendarInstant extends CalendarOptions {
  epochMilliseconds: number;
}
export interface LunarDate {
  day: number;
  month: number;
  year: number;
  isLeapMonth: boolean;
}
export interface CalendarResult {
  date: string;
  label: string;
  lunar: LunarDate;
}

function validate({ locale, timeZone }: CalendarOptions) {
  if (
    typeof locale !== "string" ||
    !Intl.DateTimeFormat.supportedLocalesOf(locale).length
  )
    throw new RangeError("Unsupported locale");
  if (typeof timeZone !== "string" || !/^[a-z]/i.test(timeZone))
    throw new RangeError("Expected named time zone");
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    calendar: "gregory",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}
function render(date: string, locale: string): CalendarResult {
  if (
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    date < "2000-01-01" ||
    date > "2030-12-31"
  )
    throw new RangeError("Expected YYYY-MM-DD in 2000–2030");
  const midnight = new Date(date + "T00:00:00Z");
  if (midnight.toISOString().slice(0, 10) !== date)
    throw new RangeError("Invalid Gregorian date");
  const ordinal = midnight.getTime() / 86400000;
  const [start, month, year, isLeapMonth] = months.findLast(
    ([first]) => first <= ordinal,
  )!;
  const label = new Intl.DateTimeFormat(locale, {
    calendar: "gregory",
    timeZone: "UTC",
    dateStyle: "long",
  }).format(midnight);
  return {
    date,
    label,
    lunar: { day: ordinal - start + 1, month, year, isLeapMonth },
  };
}
export function formatCalendarDay(input: CalendarDay) {
  validate(input);
  return render(input.date, input.locale);
}
export function formatCalendarInstant(input: CalendarInstant) {
  const ms = input.epochMilliseconds;
  if (
    !Number.isSafeInteger(ms) ||
    ms < Date.UTC(1999, 11, 31) ||
    ms >= Date.UTC(2031, 0, 2)
  )
    throw new RangeError("Instant outside supported range");
  const parts = Object.fromEntries(
    validate(input)
      .formatToParts(ms)
      .map(({ type, value }) => [type, value]),
  );
  return render([parts.year, parts.month, parts.day].join("-"), input.locale);
}
