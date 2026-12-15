import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { validate } from './validate.mjs'

const source = resolve(import.meta.dirname, '..')
for (const [label, file, from, to, error] of [
  ['license drift', 'LICENSE', 'Patentext, Inc.', 'Other', /Plugin license differs/],
  [
    'Claude license mismatch',
    '.claude-plugin/plugin.json',
    '"MIT"',
    '"ISC"',
    /Expected MIT plugin license/,
  ],
  [
    'Codex license mismatch',
    '.codex-plugin/plugin.json',
    '"MIT"',
    '"ISC"',
    /Expected MIT plugin license/,
  ],
  [
    'retired tool',
    'skills/strategy/SKILL.md',
    'get_ip_strategy`',
    'get_strategy_workspace`',
    /Unknown tool/,
  ],
  [
    'uncovered tool',
    'skills/pat/SKILL.md',
    'rename_agent_thread',
    'read_agent_thread',
    /Incomplete MCP coverage/,
  ],
  [
    'skill name mismatch',
    'skills/pat/SKILL.md',
    'name: pat',
    'name: another',
    /Invalid frontmatter/,
  ],
  ['endpoint drift', '.mcp.json', 'server.patentext.com', 'example.com', assert.AssertionError],
  [
    'version drift',
    '.claude-plugin/plugin.json',
    '"version": "',
    '"version": "9.',
    /versions differ/,
  ],
]) {
  test('rejects ' + label, (t) => {
    const root = mkdtempSync(join(tmpdir(), 'patentext-validate-'))
    t.after(() => rmSync(root, { recursive: true, force: true }))
    for (const path of [
      'README.md',
      'LICENSE',
      'package.json',
      'plugins',
      '.agents',
      '.claude-plugin',
    ])
      cpSync(join(source, path), join(root, path), { recursive: true })
    const target = join(root, 'plugins/patentext', file)
    const body = readFileSync(target, 'utf8')
    assert.ok(body.includes(from))
    writeFileSync(target, body.replace(from, to))
    assert.throws(() => validate(root), error)
  })
}
