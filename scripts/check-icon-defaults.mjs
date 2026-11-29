import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { argv } from 'node:process'
import { compileFunction, createContext } from 'node:vm'

// Load the compiled component through Wevu's native registration bridge.
const modules = new Map()
let nativeComponent
const context = createContext({
  Behavior: options => options,
  Component: (options) => {
    nativeComponent = options
  },
  clearTimeout,
  console,
  setTimeout,
  wx: {},
})

function load(file) {
  if (modules.has(file)) {
    return modules.get(file).exports
  }
  const module = { exports: {} }
  modules.set(file, module)
  const requireFromFile = specifier => load(resolve(dirname(file), specifier))
  const evaluate = compileFunction(readFileSync(file, 'utf8'), ['exports', 'require', 'module'], {
    filename: file,
    parsingContext: context,
  })
  evaluate(module.exports, requireFromFile, module)
  return module.exports
}

const output = argv[2] ?? 'dist'
const icon = load(resolve(output, 'md3e/icon/Icon.js')).default
assert.ok(nativeComponent?.properties, 'Icon must register native component properties')
const defaults = Object.fromEntries(
  Object.entries(nativeComponent.properties).map(([name, property]) => [name, property.value]),
)
assert.equal(defaults.weight, 400, 'Omitting weight must register 400 in the native component')
assert.equal(defaults.grade, 0)
assert.equal(defaults.opticalSize, 24, 'Omitting opticalSize must register 24 in the native component')

function setupIcon(name, overrides = {}) {
  return icon.setup({ ...defaults, name, ...overrides }, { expose() {} })
}

for (const name of ['add', 'add_circle', 'account_circle', 'access_time', 'search', 'add_ad']) {
  const regular = setupIcon(name)
  assert.equal(regular.fontClass.value, '', name)
  assert.equal(regular.style.value['font-variation-settings'], undefined, name)
}

const regular = setupIcon('add_circle')
const filled = setupIcon('add_circle', { fill: true })
assert.equal(filled.fontClass.value, '')
assert.notEqual(filled.glyph.value, regular.glyph.value)
assert.equal(regular.glyph.value, setupIcon('add_circle_outline').glyph.value)

const bold = setupIcon('add_circle', { weight: 700 })
assert.equal(bold.fontClass.value, 'md3e-icon--adjustable')
assert.match(bold.style.value['font-variation-settings'], /'wght' 700, 'GRAD' 0, 'opsz' 24/)
const optical = setupIcon('add_circle', { opticalSize: 48 })
assert.match(optical.style.value['font-variation-settings'], /'wght' 400, 'GRAD' 0, 'opsz' 48/)
console.log('Icon native defaults and rendering branches passed')
