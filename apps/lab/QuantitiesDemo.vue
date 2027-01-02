<script setup lang="ts">
import { computed, ref } from 'vue'
import { convertQuantity, parseMoney } from './vendor/quantities/ts/index'
import license from './vendor/quantities/LICENSE?raw'
import { lang as l, vi } from './data'

const units = ['kg', 'g', 'km', 'm', 'L', 'mL', 'case', 'each', 'pallet']
const quantityInput = ref('1.25')
const from = ref('kg')
const to = ref('g')
const amount = ref('1.20')
const currency = ref('USD')

function calculate(run: () => string) {
  try {
    return { value: run(), error: '' }
  } catch (error) {
    return { value: '', error: String((error as { code?: string })?.code || 'UNAVAILABLE') }
  }
}
const quantity = computed(() => calculate(() => convertQuantity({
  value: quantityInput.value, from: from.value, to: to.value
})))
const money = computed(() => calculate(() => parseMoney({
  value: amount.value, currency: currency.value
})))

function warning(code: string) {
  switch (code) {
    case 'CONTEXT_REQUIRED':
      return l('Missing pack size. Item-specific packaging data is unavailable in this demo.',
        'Thiếu quy cách đóng gói. Bản minh họa chưa có dữ liệu đóng gói theo mặt hàng.')
    case 'DIMENSION_MISMATCH':
      return l('Choose two units of the same dimension.', 'Chọn hai đơn vị cùng loại đại lượng.')
    case 'INVALID_VALUE':
      return l('Enter up to 128 characters using digits, an optional leading minus and a decimal point.',
        'Nhập tối đa 128 ký tự gồm chữ số, dấu trừ ở đầu nếu cần và dấu chấm thập phân.')
    case 'PRECISION_LOSS':
      return l('Too many decimal places for this currency. No rounding applied.',
        'Quá nhiều chữ số thập phân cho tiền tệ này. Giá trị chưa được làm tròn.')
    default:
      return l('Calculation unavailable.', 'Không thể tính kết quả.')
  }
}

// Group only the integer part. Keep the sign and all fractional digits intact.
function display(value: string) {
  const [whole, fraction] = value.replace(/^-/, '').split('.')
  const grouped = new Intl.NumberFormat(vi.value ? 'vi-VN' : 'en-US').format(BigInt(whole))
  return (value.startsWith('-') ? '-' : '') + grouped + (fraction ? (vi.value ? ',' : '.') + fraction : '')
}
</script>

<template>
  <div class="quantities-demo">
    <p id="decimal-help">{{ l('Use a decimal point without grouping. Changing language only changes the display.',
      'Dùng dấu chấm thập phân và không phân nhóm chữ số. Đổi ngôn ngữ chỉ thay đổi cách hiển thị.') }}</p>
    <section aria-labelledby="conversion-title">
      <h2 id="conversion-title">{{ l('Convert units', 'Quy đổi đơn vị') }}</h2>
      <label>{{ l('Quantity', 'Số lượng') }}
        <input v-model="quantityInput" dir="ltr" aria-describedby="decimal-help quantity-result"
          :aria-invalid="quantity.error === 'INVALID_VALUE'">
      </label>
      <div class="units">
        <label>{{ l('From', 'Từ') }}
          <select v-model="from" dir="ltr" aria-describedby="quantity-result">
            <option v-for="unit in units" :key="unit">{{ unit }}</option>
          </select>
        </label>
        <label>{{ l('To', 'Sang') }}
          <select v-model="to" dir="ltr" aria-describedby="quantity-result">
            <option v-for="unit in units" :key="unit">{{ unit }}</option>
          </select>
        </label>
      </div>
      <div id="quantity-result" role="status" aria-atomic="true">
        <template v-if="quantity.error">{{ warning(quantity.error) }}</template>
        <template v-else>
          {{ l('Converted quantity', 'Kết quả quy đổi') }}
          <strong dir="ltr">{{ display(quantity.value) }} {{ to }}</strong>
          {{ l('Exact decimal', 'Số thập phân chính xác') }} <bdi dir="ltr">{{ quantity.value }}</bdi>
        </template>
      </div>
    </section>
    <section aria-labelledby="money-title">
      <h2 id="money-title">{{ l('Minor units', 'Đơn vị tiền nhỏ nhất') }}</h2>
      <label>{{ l('Amount', 'Số tiền') }}
        <input v-model="amount" dir="ltr" aria-describedby="decimal-help money-result" :aria-invalid="money.error === 'INVALID_VALUE' || money.error === 'PRECISION_LOSS'">
      </label>
      <label>{{ l('Currency', 'Tiền tệ') }}
        <select v-model="currency" dir="ltr" aria-describedby="money-result">
          <option v-for="code in ['USD','VND','JPY','KWD']" :key="code">{{ code }}</option>
        </select>
      </label>
      <div id="money-result" role="status" aria-atomic="true">
        <template v-if="money.error">{{ warning(money.error) }}</template>
        <template v-else>
          {{ currency }} · {{ l('Minor units', 'Đơn vị tiền nhỏ nhất') }}
          <strong dir="ltr">{{ display(money.value) }}</strong>
          {{ l('Exact integer', 'Số nguyên chính xác') }} <bdi dir="ltr">{{ money.value }}</bdi>
        </template>
      </div>
    </section>
    <details>
      <summary>{{ l('Quantities license', 'Giấy phép Quantities') }} · Apache-2.0</summary>
      <pre lang="en" dir="ltr">{{ license }}</pre>
    </details>
  </div>
</template>

<style scoped>
details { grid-column:1/-1; min-width:0 }
summary { cursor:pointer; padding-block:12px }
details pre { white-space:pre-wrap; overflow-wrap:anywhere; font-size:0.875rem }
.quantities-demo { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr)); gap:20px; max-width:960px; overflow-wrap:anywhere }
p { grid-column:1/-1; color:var(--tt-secondary) }
section { display:grid; grid-template-rows:auto auto auto 1fr; gap:18px; min-width:0; padding:clamp(12px,2vw,24px); border:var(--rule); border-radius:16px; background:var(--tt-surface) }
.units { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,6rem),1fr)); gap:12px }
label { min-width:0 }
input,select { display:block; margin-top:6px; min-height:44px; width:100%; padding:8px; background:var(--tt-surface); border:1px solid var(--tt-secondary); border-radius:8px; scroll-margin-block:90px }
[role=status] { background:var(--tt-subtle); border-inline-start:4px solid var(--tt-accent); border-radius:6px; padding:16px; font-variant-numeric:tabular-nums }
strong { display:block; font-size:1.6rem; line-height:1.4; margin-block:4px; text-align:match-parent; color:var(--tt-ink); font-weight:650 }
</style>
