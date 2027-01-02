import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {mkdtempSync, readFileSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const workflow = readFileSync(new URL('../.github/workflows/npm-publish.yml', import.meta.url), 'utf8')
  .replaceAll('\r', '')
const registry = workflow.split('\n  registry:\n')[1]
const download = registry.slice(registry.indexOf('set -euo pipefail'), registry.indexOf('npm install'))
  .replace(/^ {10}/gm, '')

function verify(mode) {
  const cwd = mkdtempSync(join(tmpdir(), 'registry-'))
  try {
    const result = spawnSync('bash', ['-c', `
      unset SECONDS
      SECONDS=0
      sleep() { SECONDS=$((SECONDS + $1)); }
      npm() { echo "Unexpected npm call" >&2; exit 99; }
      timeout() {
        [[ "$1" == --kill-after=* && "$2" == "$((600 - SECONDS))" && "$3 $4 $5" == "npm pack @tubatek/ui@$VERSION" ]] || exit 98
        echo "attempt $SECONDS"
        case "$MODE" in
          corrupt) echo wrong > "$FILE"; return 0 ;;
          integrity) echo 'npm error code EINTEGRITY' >&2; return 1 ;;
          delayed) if (( SECONDS >= 590 )); then printf valid > "$FILE"; return 0; fi ;;
          expired) printf valid > "$FILE" ;;
        esac
        echo 'npm error code E404' >&2
        SECONDS=$((SECONDS + 1))
        return 1
      }
      ${download}
      echo verified
    `], {
      cwd, encoding: 'utf8', timeout: 15000,
      env: {...process.env, MODE: mode, VERSION: '2.0.0', FILE: 'tubatek-ui-2.0.0.tgz',
        DIGEST: createHash('sha256').update('valid').digest('hex')}
    })
    if (result.error) throw result.error
    return result
  } finally {
    rmSync(cwd, {recursive: true, force: true})
  }
}

test('anonymous pack recovers from E404 near the ten-minute deadline', () => {
  const result = verify('delayed')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /attempt 594\n.*: OK\nverified/)
})

test('expiry rejects even a leftover archive with a valid digest', () => {
  const result = verify('expired')
  assert.equal(result.status, 1)
  assert.match(result.stderr, /timed out after 600 seconds/)
  assert.equal(result.stdout.trim().split('\n').at(-1), 'attempt 594')
})

for (const mode of ['corrupt', 'integrity']) {
  test(`fail immediately on ${mode} archive errors`, () => {
    const result = verify(mode)
    assert.equal(result.status, 1)
    assert.equal(result.stdout.match(/attempt/g)?.length, 1)
    assert.doesNotMatch(result.stdout, /verified/)
    assert.match(result.stdout + result.stderr, mode === 'corrupt' ? /FAILED/ : /EINTEGRITY/)
  })
}
