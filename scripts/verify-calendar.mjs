// https://github.com/tubatek/calendar/tree/494e2f07a1a07eaf293a0e87c6c6bf04bc3757d7
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const root = new URL('../apps/lab/vendor/calendar/', import.meta.url)
const expected = {
  LICENSE: 'cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30',
  NOTICE: '27bea41ce289139175d8232962fe33dc20350f319a4ff46907b485e33833ac53',
  'index.ts': 'd3fe6eea51b8439e630214dd8d6de007983b69d90e9cba2f27cd2dfe9aa4ee35',
  'months.ts': '19787314c0118a2f95b47c36d0399feb78570fe32b02c09827513dd50ee48d11'
}
assert.deepEqual(readdirSync(root).sort(), Object.keys(expected).sort())
for (const [file, hash] of Object.entries(expected)) {
  const bytes = readFileSync(new URL(file, root))
  assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, file)
  console.log(hash, file)
}
