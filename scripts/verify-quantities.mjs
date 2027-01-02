import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'

// Unmodified files from https://github.com/tubatek/quantities/tree/798a7f567fa157cde6dc8db1ae67cd172d865310
const root = new URL('../apps/lab/vendor/quantities/', import.meta.url)
const hashes = {
  'ts/index.ts': 'b9c4ac9f9da1603453784346861e8728fd11748013d6746769ffee840b4c5c32',
  LICENSE: 'c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4'
}
assert.deepEqual(readdirSync(root).sort(), ['LICENSE', 'ts'])
assert.deepEqual(readdirSync(new URL('ts/', root)), ['index.ts'])
for (const [path, expected] of Object.entries(hashes)) {
  const bytes = readFileSync(new URL(path, root))
  assert.equal(createHash('sha256').update(bytes).digest('hex'), expected, path)
}
