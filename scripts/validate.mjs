import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import tools from './tools.json' with { type: 'json' }

const skills = [
  'administration',
  'application-review',
  'disclosures',
  'inventions',
  'pat',
  'patentext',
  'portfolio',
  'projects',
  'strategy',
]
const endpoint = 'https://server.patentext.com/mcp'
const docs = 'https://docs.patentext.com'
const marketplace = 'patentext-agent-plugins'
const read = (path) => readFileSync(path, 'utf8')
const json = (path) => JSON.parse(read(path))

export function validate(root) {
  const plugin = join(root, 'plugins/patentext')
  const license = read(join(root, 'LICENSE')).replaceAll('\r\n', '\n')
  assert.equal(json(join(root, 'package.json')).license, 'MIT', 'Expected MIT package license')
  assert.match(license, /^MIT License\n\nCopyright \(c\) 2026 Patentext, Inc\.\n/)
  assert.ok(license.includes('Permission is hereby granted, free of charge'))
  assert.ok(
    license.includes('The above copyright notice and this permission notice shall be included'),
  )
  assert.ok(license.trimEnd().endsWith('USE OR OTHER DEALINGS IN THE SOFTWARE.'))
  assert.equal(
    read(join(plugin, 'LICENSE')).replaceAll('\r\n', '\n'),
    license,
    'Plugin license differs',
  )
  const codex = json(join(plugin, '.codex-plugin/plugin.json'))
  const claude = json(join(plugin, '.claude-plugin/plugin.json'))
  const shared = json(join(plugin, '.mcp.json'))
  const portable = json(join(root, 'examples/mcp.json'))
  for (const file of ['mcp.json', 'assets/README.md']) {
    assert.ok(!existsSync(join(plugin, file)), 'Keep ' + file + ' outside the plugin')
  }
  assert.equal(
    existsSync(join(plugin, 'plugin.json')),
    false,
    'Root manifest overrides Codex discovery',
  )
  assert.equal(codex.skills, './skills/')
  assert.equal(codex.mcpServers, './.mcp.json')
  assert.match(codex.version, /^\d+\.\d+\.\d+$/)
  assert.ok(codex.description?.trim())
  assert.ok(Array.isArray(codex.keywords) && codex.keywords.length > 0, 'Missing plugin keywords')
  assert.ok(codex.keywords.every((term) => typeof term === 'string' && term.trim()))
  assert.deepEqual(claude.keywords, codex.keywords, 'Plugin keywords differ')
  for (const manifest of [claude, codex]) {
    assert.equal(manifest.name, 'patentext')
    assert.equal(manifest.license, 'MIT', 'Expected MIT plugin license')
    assert.equal(manifest.version, codex.version, 'Plugin versions differ')
    assert.equal(manifest.description, codex.description)
    assert.equal(manifest.homepage, 'https://patentext.com')
    assert.ok(manifest.author.name.trim())
  }
  assert.equal(claude.icon, './.claude-plugin/icon.png')
  assert.equal(codex.interface.logo, './assets/icon.png')
  assert.equal(codex.interface.composerIcon, codex.interface.logo)
  const icon = readFileSync(join(plugin, claude.icon))
  assert.ok(icon.length > 0)
  assert.ok(icon.equals(readFileSync(join(plugin, codex.interface.logo))), 'Plugin icons differ')
  for (const dir of ['.agents/plugins', '.claude-plugin']) {
    const catalog = json(join(root, dir, 'marketplace.json'))
    assert.equal(catalog.name, marketplace)
    assert.equal(catalog.plugins.length, 1)
    const [entry] = catalog.plugins
    assert.equal(entry.name, codex.name)
    if (dir === '.claude-plugin') {
      assert.equal(entry.source, './plugins/patentext')
      assert.equal(entry.description, codex.description)
      assert.ok(catalog.owner.name.trim())
    } else {
      assert.deepEqual(entry.source, { source: 'local', path: './plugins/patentext' })
      assert.equal(entry.policy.installation, 'AVAILABLE')
    }
  }
  assert.deepEqual(shared.mcpServers, { patentext: { type: 'http', url: endpoint } })
  assert.deepEqual(portable.mcpServers, {
    Patentext: {
      type: 'streamable-http',
      url: endpoint,
      extensions: { 'com.openai': { auth: { type: 'oauth' } } },
    },
  })
  const paths = new Set()
  const covered = new Set()
  assert.deepEqual(readdirSync(join(plugin, 'skills')).sort(), skills)
  for (const name of skills) {
    const body = read(join(plugin, 'skills', name, 'SKILL.md')).replaceAll('\r\n', '\n')
    // Deliberately restrict frontmatter to two plain, single-line fields.
    const front = body.match(/^---\nname: ([a-z-]+)\ndescription: ([A-Za-z][^\n]+)\n---\n\n# .+/)
    assert.ok(
      front && front[1] === name && !/:\s|\s#/.test(front[2]),
      'Invalid frontmatter for ' + name,
    )
    assert.ok(body.split(/\s+/).length <= 400, name + ' should stay under 400 words')
    const guide = body.match(/listed `([a-z-]+)` guide/)
    assert.ok(guide && body.includes('`read_product_docs`'), 'Missing guide for ' + name)
    paths.add('/workflows/' + guide[1] + '.md')
    for (const [tool] of body.matchAll(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/g)) {
      if (tool === 'approval_required') continue
      assert.ok(Object.hasOwn(tools, tool), 'Unknown tool ' + tool + ' in ' + name)
      covered.add(tool)
    }
  }
  assert.deepEqual([...covered].sort(), Object.keys(tools).sort(), 'Incomplete MCP coverage')
  for (const file of [join(root, 'README.md'), join(plugin, 'README.md')]) {
    for (const [, url] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
      if (url.startsWith(docs + '/')) paths.add(new URL(url).pathname.replace(/\/$/, '') + '.md')
      else if (!url.startsWith('https://') && !url.startsWith('#'))
        assert.ok(existsSync(resolve(file, '..', url.split('#')[0])), 'Missing ' + url)
    }
  }
  return paths
}

async function checkDocs(paths) {
  async function get(path) {
    const res = await fetch(docs + path, { signal: AbortSignal.timeout(15000), redirect: 'error' })
    assert.equal(res.status, 200, path)
    return res.text()
  }
  const index = await get('/llms.txt')
  for (const path of paths) {
    assert.ok(index.includes('(' + docs + path + ')'), 'Not indexed ' + path)
    assert.match(await get(path), /^# /m, path)
  }
  console.log('Checked ' + paths.size + ' published guides')
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const paths = validate(resolve(import.meta.dirname, '..'))
  const args = process.argv.slice(2)
  if (args.includes('--spec')) {
    const source = read(args[args.indexOf('--spec') + 1])
    const rows = [...source.matchAll(/^\|\s*`(\w+)`\s*\|\s*(Read|Approval|Direct|Decision)\s*\|/gm)]
    assert.equal(rows.length, Object.keys(tools).length)
    assert.deepEqual(Object.fromEntries(rows.map(([, name, level]) => [name, level])), tools)
  }
  console.log('Validated both marketplaces, nine skills and all ' + Object.keys(tools).length + ' MCP tools')
  if (args.includes('--docs')) await checkDocs(paths)
}
