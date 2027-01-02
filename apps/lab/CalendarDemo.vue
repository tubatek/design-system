<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { lang as l } from './data'
import { calendarDay, today } from './calendar'
import { formatCalendarDay } from './vendor/calendar'
import notice from './vendor/calendar/NOTICE?raw'
import license from './vendor/calendar/LICENSE?raw'

const props = defineProps<{ rtl: boolean }>()
const locale = ref('vi-VN')
const timeZone = ref('Asia/Ho_Chi_Minh')
const lunar = ref(false)
const selected = ref('2026-02-17')
const cursor = ref(selected.value)
const table = ref<HTMLTableElement>()
const iso = (date: Date) => date.toISOString().slice(0, 10)
function offset(date: string, days: number) {
  const value = new Date(date)
  value.setUTCDate(value.getUTCDate() + days)
  return iso(value)
}
function month(delta: number) {
  const value = new Date(cursor.value)
  const day = value.getUTCDate()
  value.setUTCMonth(value.getUTCMonth() + delta + 1, 0)
  value.setUTCDate(Math.min(day, value.getUTCDate()))
  return iso(value)
}
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale.value, { ...options, timeZone: 'UTC' })
const full = computed(() => format({ dateStyle: 'full' }))
const title = computed(() => format({ month: 'long', year: 'numeric' }).format(new Date(cursor.value)))
const weekdays = computed(() => {
  const short = format({ weekday: 'short' })
  const long = format({ weekday: 'long' })
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.UTC(2024, 0, i + 1))
    return { short: short.format(date), long: long.format(date) }
  })
})
const weeks = computed(() => {
  const first = cursor.value.slice(0, 8) + '01'
  const start = (new Date(first).getUTCDay() + 6) % 7
  const rows: string[][] = []
  for (let i = -start; i < 31; i += 7) {
    const row = weekdays.value.map((_, j) => offset(first, i + j))
    if (row.some(inMonth)) rows.push(row)
  }
  return rows
})
function inMonth(date: string) {
  return date.slice(0, 7) === cursor.value.slice(0, 7)
}
const result = computed(() => lunar.value ? calendarDay({
  date: selected.value, locale: locale.value, timeZone: timeZone.value
}, formatCalendarDay) : null)
function select(date: string) {
  cursor.value = selected.value = date
}
async function navigate(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  const right = props.rtl ? -1 : 1
  const index = (new Date(cursor.value).getUTCDay() + 6) % 7
  const steps: Record<string, number> = {
    ArrowRight: right, ArrowLeft: -right, ArrowUp: -7, ArrowDown: 7, Home: -index, End: 6 - index
  }
  if (event.key === 'PageUp' || event.key === 'PageDown') {
    cursor.value = month(event.key === 'PageUp' ? -1 : 1)
  } else if (Object.hasOwn(steps, event.key)) {
    cursor.value = offset(cursor.value, steps[event.key])
  } else return
  event.preventDefault()
  await nextTick()
  table.value?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus()
}
</script>

<template>
  <div class="calendar-demo">
    <section>
      <header>
        <button dir="ltr" :aria-label="l('Previous month','Tháng trước')" @click="cursor = month(-1)">{{ rtl ? '›' : '‹' }}</button>
        <h2 id="month" aria-live="polite" :lang="locale">{{ title }}</h2>
        <button dir="ltr" :aria-label="l('Next month','Tháng sau')" @click="cursor = month(1)">{{ rtl ? '‹' : '›' }}</button>
      </header>
      <table ref="table" :lang="locale" aria-labelledby="month" aria-describedby="day-help" @keydown="navigate">
        <thead><tr><th v-for="day in weekdays" :key="day.long" scope="col" :abbr="day.long">{{ day.short }}</th></tr></thead>
        <tbody>
          <tr v-for="week in weeks" :key="week[0]">
            <td v-for="date in week" :key="date">
              <button v-if="inMonth(date)" :tabindex="date === cursor ? 0 : -1"
                :aria-label="full.format(new Date(date))" :aria-pressed="date === selected"
                @click="select(date)">{{ Number(date.slice(-2)) }}</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p id="day-help">{{ l('Use arrows to move, Page Up or Page Down to change month and Enter to select.',
        'Dùng phím mũi tên để di chuyển, Page Up hoặc Page Down để đổi tháng và Enter để chọn.') }}</p>
      <button class="btn" @click="select(today(timeZone))">{{ l('Today','Hôm nay') }}</button>
    </section>
    <section class="details">
      <h2>{{ l('Selected date','Ngày đã chọn') }}</h2>
      <div role="status">
        <strong dir="ltr" :lang="locale">{{ result?.label ?? full.format(new Date(selected)) }}</strong>
        <time :datetime="selected" dir="ltr">{{ selected }}</time>
        <p v-if="result" dir="ltr">
          {{ l('Vietnamese lunar date','Âm lịch Việt Nam') }} ·
          {{ l('day','ngày') }} {{ result.lunar.day }},
          {{ l('month','tháng') }} {{ result.lunar.month }}{{ result.lunar.isLeapMonth ? l(' (leap)', ' nhuận') : '' }},
          {{ l('year','năm') }} {{ result.lunar.year }}
        </p>
        <p v-else-if="lunar" dir="ltr">{{ l('Lunar date unavailable. Supported years are 2000–2030.',
          'Không có ngày âm lịch. Chỉ hỗ trợ năm 2000–2030.') }}</p>
      </div>
      <label>{{ l('Date locale','Ngôn ngữ hiển thị ngày') }}
        <select v-model="locale"><option>vi-VN</option><option>en-US</option></select>
      </label>
      <label>{{ l('Time zone','Múi giờ') }}
        <select v-model="timeZone" dir="ltr">
          <option>Asia/Ho_Chi_Minh</option><option>UTC</option><option>America/Los_Angeles</option>
        </select>
      </label>
      <label><input type="checkbox" v-model="lunar"> {{ l('Show lunar date','Hiện ngày âm lịch') }}</label>
      <p>{{ l('Time zone determines today. The selected date stays fixed.',
        'Múi giờ xác định ngày hôm nay. Ngày đã chọn được giữ nguyên.') }}</p>
      <p v-if="lunar" dir="ltr">{{ l('Vietnamese lunar dates use UTC+7 and do not determine public holidays.',
        'Âm lịch Việt Nam dùng UTC+7 và không xác định lịch nghỉ lễ.') }}</p>
      <details>
        <summary>{{ l('Calendar license and credits','Giấy phép và nguồn lịch') }}</summary>
        <div lang="en" dir="ltr">{{ notice + '\n' + license }}</div>
      </details>
    </section>
  </div>
</template>

<style scoped>
.calendar-demo { display:grid; grid-template-columns:minmax(0, 1.6fr) minmax(16rem, 1fr); gap:20px; max-width:960px; align-items:start }
section { background:var(--tt-surface); border:var(--rule); border-radius:16px; padding:clamp(8px, 2vw, 24px); min-width:0 }
header { display:flex; align-items:center; justify-content:space-between; text-align:center }
#day-help { margin-bottom:12px }
header button { font-size:26px; min-width:44px }
button { min-height:44px; border-radius:10px }
button:hover { background:var(--tt-muted) }
table { width:100%; table-layout:fixed; border-spacing:0 6px; margin:14px 0; font-variant-numeric:tabular-nums }
th { color:var(--tt-secondary); font-size:13px }
td { padding:1px }
td button { width:100%; scroll-margin-block:90px }
button[aria-pressed=true] { background:var(--tt-action); color:var(--tt-on-action); font-weight:bold; box-shadow:inset 0 -4px var(--tt-accent) }
details { min-width:0 }
summary { cursor:pointer; color:var(--tt-link) }
details div { white-space:pre-wrap; font-size:13px }
.details { display:grid; gap:16px }
.details > div { background:var(--tt-subtle); border-inline-start:4px solid var(--tt-accent); padding:14px }
time { display:block; text-align:match-parent; color:var(--tt-secondary) }
select { display:block; width:100%; margin-top:6px; padding:8px; min-height:44px; background:var(--tt-surface); border:1px solid var(--tt-secondary); border-radius:8px }
@media(max-width:1000px) { .calendar-demo { grid-template-columns:minmax(0,1fr) } }
@media(forced-colors:active) { button[aria-pressed=true] { border:3px solid Highlight } }
</style>
