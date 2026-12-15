import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const CODE_EXTS = new Set(['.js', '.mjs', '.jsx'])

const BACKEND_FEATURE_ALLOWLIST = {
  activity: new Set(),
  coach: new Set(['settings']),
  lookup: new Set(['settings', 'word']),
  maintenance: new Set(['activity', 'coach', 'lookup', 'phrase', 'report', 'weekly', 'word']),
  phrase: new Set(['activity', 'settings', 'word']),
  report: new Set(['settings', 'word']),
  settings: new Set(),
  summary: new Set(['activity', 'coach', 'settings', 'word']),
  tts: new Set(['settings', 'word']),
  weekly: new Set(['activity', 'coach', 'settings', 'word']),
  word: new Set(['activity', 'settings']),
}

const CLIENT_FEATURE_ALLOWLIST = {
  coach: new Set(),
  dashboard: new Set(['weekly']),
  lookup: new Set(),
  phrase: new Set(),
  report: new Set(),
  settings: new Set(),
  weekly: new Set(),
  word: new Set(),
}

function collectFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) collectFiles(full, out)
    else if (CODE_EXTS.has(path.extname(entry.name))) out.push(full)
  }
  return out
}

function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
}

function extractImports(source) {
  const clean = stripComments(source)
  const specs = []
  const re = /(?:^|\n)\s*(?:import|export)\s+(?:([\s\S]*?)\s+from\s+)?['"]([^'"]+)['"]/g
  let m
  while ((m = re.exec(clean)) !== null) {
    specs.push({ clause: (m[1] || '').trim(), spec: m[2] })
  }
  return specs
}

function loadSubpathImports(rootDir) {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'))
    return pkg && pkg.imports && typeof pkg.imports === 'object' ? pkg.imports : {}
  } catch {
    return {}
  }
}

function resolveImport(fromFile, spec, rootDir, importsMap) {
  let base = null
  if (spec.startsWith('.')) {
    base = path.resolve(path.dirname(fromFile), spec)
  } else if (spec.startsWith('#')) {
    for (const [pattern, targetPattern] of Object.entries(importsMap)) {
      if (typeof targetPattern !== 'string') continue
      if (pattern.endsWith('/*') && targetPattern.endsWith('/*')) {
        const prefix = pattern.slice(0, -1)
        if (spec.startsWith(prefix)) {
          const rest = spec.slice(prefix.length)
          base = path.resolve(rootDir, targetPattern.slice(0, -1) + rest)
          break
        }
      } else if (pattern === spec) {
        base = path.resolve(rootDir, targetPattern)
        break
      }
    }
    if (!base) return null
  } else {
    return null
  }
  for (const cand of [base, `${base}.js`, `${base}.jsx`, `${base}.mjs`, path.join(base, 'index.js')]) {
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand
  }
  return null
}

function classifySrc(relPosix) {
  if (relPosix.startsWith('src/shared/')) return { layer: 'shared', feature: null }
  if (relPosix === 'src/core/db.js' || relPosix.startsWith('src/core/')) return { layer: 'core', feature: null }
  if (relPosix.startsWith('src/host/')) return { layer: 'host', feature: null }
  const featMatch = relPosix.match(/^src\/features\/([^/]+)\//)
  if (featMatch) return { layer: 'features', feature: featMatch[1] }
  const clientFeatMatch = relPosix.match(/^src\/client\/features\/([^/]+)\//)
  if (clientFeatMatch) return { layer: 'client', feature: clientFeatMatch[1] }
  if (relPosix.startsWith('src/client/')) return { layer: 'client', feature: null }
  return { layer: 'other', feature: null }
}

function findCycles(graph) {
  const state = new Map() // 0 unvisited, 1 visiting, 2 visited
  const stack = []
  const cycles = []
  const seenKey = new Set()

  function dfs(node) {
    state.set(node, 1)
    stack.push(node)
    for (const next of graph.get(node) || []) {
      const s = state.get(next) || 0
      if (s === 1) {
        const idx = stack.indexOf(next)
        const cycle = stack.slice(idx).concat(next)
        const key = cycle.join(' -> ')
        if (!seenKey.has(key)) {
          seenKey.add(key)
          cycles.push(key)
        }
      } else if (s === 0 && graph.has(next)) {
        dfs(next)
      }
    }
    stack.pop()
    state.set(node, 2)
  }

  for (const node of graph.keys()) {
    if ((state.get(node) || 0) === 0) dfs(node)
  }
  return cycles
}

function checkNaming(rel, info, violations) {
  const base = path.posix.basename(rel)
  const ext = path.posix.extname(rel)
  const stem = base.slice(0, -ext.length)

  if (!/^[A-Za-z][A-Za-z0-9]*$/.test(stem)) {
    violations.push(`[naming] ${rel} stem must be pure camelCase/PascalCase without extra dots, hyphens, or underscores`)
    return
  }

  if (rel.startsWith('src/core/db/')) {
    if (!/^db[A-Z][A-Za-z0-9]*\.js$/.test(base)) {
      violations.push(`[naming] ${rel} must match db<Role>.js`)
    }
    return
  }

  if (rel.startsWith('src/host/routes/')) {
    if (!/^[a-z][A-Za-z0-9]*Routes\.js$/.test(base)) {
      violations.push(`[naming] ${rel} must match <domain>Routes.js`)
    }
    return
  }

  if (info.layer === 'features' && info.feature && path.posix.dirname(rel) === `src/features/${info.feature}`) {
    const re = new RegExp(`^${info.feature}[A-Z][A-Za-z0-9]*\\.js$`)
    if (!re.test(base)) {
      violations.push(`[naming] ${rel} must match ${info.feature}<Role>.js`)
    }
    return
  }

  if (info.layer === 'client' && info.feature && path.posix.dirname(rel) === `src/client/features/${info.feature}`) {
    const pascal = info.feature[0].toUpperCase() + info.feature.slice(1)
    if (ext === '.jsx') {
      const re = new RegExp(`^${pascal}[A-Z][A-Za-z0-9]*\\.jsx$`)
      if (!re.test(base)) {
        violations.push(`[naming] ${rel} must match ${pascal}<Role>.jsx`)
      }
    } else if (ext === '.js') {
      const re = new RegExp(`^(use${pascal}[A-Za-z0-9]*|${info.feature}[A-Z][A-Za-z0-9]*)\\.js$`)
      if (!re.test(base)) {
        violations.push(`[naming] ${rel} must match use${pascal}*.js or ${info.feature}<Role>.js`)
      }
    }
  }
}

export function checkArchitecture(rootDir = ROOT) {
  const srcRoot = path.join(rootDir, 'src')
  const files = collectFiles(srcRoot).sort()
  const importsMap = loadSubpathImports(rootDir)
  const graph = new Map()
  const violations = []

  for (const file of files) {
    const rel = path.relative(rootDir, file).split(path.sep).join('/')
    const fromInfo = classifySrc(rel)
    checkNaming(rel, fromInfo, violations)
    const content = fs.readFileSync(file, 'utf8')
    if (rel.startsWith('src/client/') && rel.endsWith('.jsx') && !/^import\s+React\b/m.test(content)) {
      violations.push(`[jsx-react] ${rel} must default-import React for classic JSX transform`)
    }
    const imports = extractImports(content)
    const deps = []

    for (const { clause, spec } of imports) {
      if (spec.startsWith('node:')) {
        if (fromInfo.layer === 'shared' || fromInfo.layer === 'client') {
          violations.push(`[builtin] ${rel} must not import "${spec}"`)
        }
        continue
      }
      if (spec.startsWith('../')) {
        violations.push(`[alias] ${rel} should use a # alias instead of "${spec}"`)
      }
      if (!spec.startsWith('.') && !spec.startsWith('#')) {
        if (fromInfo.layer === 'shared' && spec === 'react') {
          violations.push(`[shared] ${rel} must not depend on "${spec}"`)
        }
        continue
      }

      const targetAbs = resolveImport(file, spec, rootDir, importsMap)
      if (!targetAbs) {
        violations.push(`[unresolved-import] ${rel} -> "${spec}"`)
        continue
      }
      const targetRel = path.relative(rootDir, targetAbs).split(path.sep).join('/')
      if (CODE_EXTS.has(path.extname(targetRel))) {
        deps.push(targetRel)
      }
      const toInfo = classifySrc(targetRel)

      if (fromInfo.layer === 'shared') {
        if (toInfo.layer !== 'shared') {
          violations.push(`[shared-boundary] ${rel} -> ${targetRel}`)
        }
      } else if (fromInfo.layer === 'core') {
        if (toInfo.layer === 'host' || toInfo.layer === 'features' || toInfo.layer === 'client') {
          violations.push(`[core-boundary] ${rel} -> ${targetRel}`)
        }
      } else if (fromInfo.layer === 'features') {
        if (toInfo.layer === 'host' || toInfo.layer === 'client') {
          violations.push(`[feature-boundary] ${rel} -> ${targetRel}`)
        }
        if (rel.endsWith('Service.js') && /\b(loadState|saveState)\b/.test(clause)) {
          violations.push(`[incremental-repo] ${rel} must not import full-DB loadState/saveState from ${targetRel}`)
        }
        if (toInfo.layer === 'features' && toInfo.feature && toInfo.feature !== fromInfo.feature) {
          const allowed = BACKEND_FEATURE_ALLOWLIST[fromInfo.feature]
          if (!allowed || !allowed.has(toInfo.feature)) {
            violations.push(`[feature-coupling] ${rel} -> ${targetRel}`)
          }
        }
      } else if (fromInfo.layer === 'client') {
        if (toInfo.layer === 'core' || toInfo.layer === 'host' || toInfo.layer === 'features') {
          violations.push(`[client-boundary] ${rel} -> ${targetRel}`)
        }
        if (toInfo.layer === 'client' && fromInfo.feature && toInfo.feature && toInfo.feature !== fromInfo.feature) {
          const allowed = CLIENT_FEATURE_ALLOWLIST[fromInfo.feature]
          if (!allowed || !allowed.has(toInfo.feature)) {
            violations.push(`[client-feature-coupling] ${rel} -> ${targetRel}`)
          }
        }
      }
    }

    graph.set(rel, deps)
  }

  for (const cycle of findCycles(graph)) {
    violations.push(`[circular-dep] ${cycle}`)
  }

  return { fileCount: files.length, violations }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { fileCount, violations } = checkArchitecture()
  if (violations.length) {
    console.error(`[check-arch] ${violations.length} architectural violation(s):`)
    for (const v of violations) console.error('  -', v)
    process.exit(1)
  }
  console.log(`[check-arch] OK (${fileCount} modules checked, 0 violations, 0 cycles)`)
}
