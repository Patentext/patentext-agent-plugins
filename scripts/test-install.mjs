import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { validate } from './validate.mjs'

const repo = resolve(import.meta.dirname, '..')
validate(repo)
const source = join(repo, 'plugins/patentext')
const { version } = JSON.parse(readFileSync(join(source, '.codex-plugin/plugin.json'), 'utf8'))
const marketplace = 'patentext-agent-plugins'
const selector = 'patentext@' + marketplace
const root = mkdtempSync(join(tmpdir(), 'patentext-install-'))
const env = {
  ...process.env,
  CODEX_HOME: join(root, 'codex'),
  CLAUDE_CONFIG_DIR: join(root, 'claude'),
}
function run(client, ...args) {
  return execFileSync(client, ['plugin', ...args], {
    cwd: root,
    env,
    encoding: 'utf8',
    timeout: 60000,
  })
}
try {
  for (const dir of [env.CODEX_HOME, env.CLAUDE_CONFIG_DIR]) mkdirSync(dir)
  for (const client of ['codex', 'claude']) {
    run(client, 'marketplace', 'add', repo)
    run(client, client === 'codex' ? 'add' : 'install', selector)
    const installed = join(root, client, 'plugins/cache', marketplace, 'patentext', version)
    const skills = readdirSync(join(source, 'skills'))
    assert.deepEqual(readdirSync(join(installed, 'skills')), skills)
    for (const file of [
      'LICENSE',
      '.mcp.json',
      ...skills.map((name) => 'skills/' + name + '/SKILL.md'),
    ]) {
      assert.deepEqual(readFileSync(join(installed, file)), readFileSync(join(source, file)), file)
    }
    if (client === 'codex') {
      const list = JSON.parse(run(client, 'list', '--marketplace', marketplace, '--json'))
      assert.ok(
        list.installed.some(
          (item) => item.pluginId === selector && item.enabled && item.version === version,
        ),
      )
    } else {
      const details = run(client, 'details', selector)
      assert.match(details, /MCP servers \(1\)\s+patentext/)
      assert.match(details, /Skills \(9\)/)
    }
    console.log(
      client + ' installed Patentext ' + version + ' with all nine skills and shared MCP config',
    )
  }
} finally {
  rmSync(root, { recursive: true, force: true })
}
