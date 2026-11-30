import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { argv } from 'node:process'
import { compileFunction, createContext } from 'node:vm'

// Exercise the compiled native registration and lifecycle bridge with a fake
// clock. This checks state and cleanup; it does not verify real IDE rendering.
const modules = new Map()
const timers = new Map()
let nextTimer = 0
let now = 5000
let native
class Clock extends Date {
  static now() { return now }
}
const context = createContext({
  Behavior: options => options,
  Component: (options) => { native = options },
  Date: Clock,
  clearTimeout: id => timers.delete(id),
  console,
  setTimeout(callback, delay) {
    const id = ++nextTimer
    timers.set(id, { callback, delay })
    return id
  },
  wx: {},
})

function load(file) {
  if (modules.has(file)) {
    return modules.get(file).exports
  }
  const module = { exports: {} }
  modules.set(file, module)
  compileFunction(readFileSync(file, 'utf8'), ['exports', 'require', 'module'], {
    filename: file,
    parsingContext: context,
  })(module.exports, name => load(resolve(dirname(file), name)), module)
  return module.exports
}

const output = resolve(argv[2] ?? 'dist')
load(resolve(output, 'pages/components/loading-indicator/LoadingIndicator.js'))
assert.equal(native.properties.progress.value, null, 'omitted native progress must stay indeterminate')
assert.equal(native.properties.reducedMotion.value, false)
const animationTimers = () => [...timers].filter(([, timer]) => timer.delay === 33)

function mount(overrides = {}) {
  const properties = Object.fromEntries(Object.entries(native.properties).map(([key, property]) => [key, property.value]))
  Object.assign(properties, overrides)
  const instance = {
    ...native.methods,
    properties,
    data: { ...native.data, ...properties },
    setData(patch, callback) {
      Object.assign(this.data, patch)
      callback?.()
    },
    triggerEvent() {},
  }
  native.lifetimes.created.call(instance)
  native.lifetimes.attached.call(instance)
  const bindings = native.methods.__weapp_vite_resolvePublicInstance.call(instance)
  const state = new Proxy(bindings, {
    get(target, key) {
      const value = target[key]
      return value && typeof value === 'object' && 'value' in value ? value.value : value
    },
  })
  return {
    state,
    set(key, value) {
      properties[key] = value
      instance.data[key] = value
      native.observers[key].call(instance, value)
    },
    hide() { native.pageLifetimes.hide.call(instance) },
    show() { native.pageLifetimes.show.call(instance) },
    close() { native.lifetimes.detached.call(instance) },
  }
}

function advance(milliseconds) {
  now += milliseconds
  const [id, timer] = animationTimers()[0] ?? []
  assert.ok(timer, 'an animation timer must be scheduled')
  timers.delete(id)
  timer.callback()
}

{
  const indicator = mount()
  assert.equal(indicator.state.isDeterminate, false)
  assert.equal(indicator.state.glyph.charCodeAt(0), 0xE000)
  assert.equal(indicator.state.shapeStyle.transform, 'rotate(90deg)')
  assert.equal(animationTimers().length, 1)
  for (let morph = 1; morph <= 14; morph++) {
    advance(650)
    assert.equal(indicator.state.glyph.charCodeAt(0), 0xE000 + morph % 7 * 20)
  }
  assert.equal(animationTimers().length, 1, 'delayed frames never create duplicate loops')
  const rotation = Number.parseFloat(indicator.state.shapeStyle.transform.slice(7)) % 360
  const expected = (90 * 15 + 360 * (9100 % 4666) / 4666) % 360
  assert.ok(Math.abs(rotation - expected) < 0.001, 'rotation carries across the seven-shape loop')
  indicator.close()
  assert.equal(animationTimers().length, 0)
  console.log('PASS native defaults, seven-shape timeline, rotation carry and detach cleanup')
}

for (const [progress, percentage] of [[0, 0], [0.4, 40], [1, 100], [-3, 0], [7, 100], [Number.NaN, 0], [Infinity, 100], [-Infinity, 0]]) {
  const indicator = mount({ progress })
  assert.equal(indicator.state.isDeterminate, true)
  assert.equal(indicator.state.percentage, percentage)
  assert.equal(indicator.state.glyph.charCodeAt(0), 0xE100 + percentage)
  assert.equal(indicator.state.shapeStyle.transform, `rotate(${-1.8 * percentage}deg)`)
  assert.equal(animationTimers().length, 0, 'determinate progress never starts a loop')
  indicator.set('progress', 0.75)
  assert.equal(indicator.state.percentage, 75)
  assert.equal(indicator.state.shapeStyle.transform, 'rotate(-135deg)')
  indicator.close()
}
console.log('PASS progress zero, updates, endpoints, NaN and range clamping')

{
  const indicator = mount()
  advance(100)
  const glyph = indicator.state.glyph
  indicator.hide()
  assert.equal(animationTimers().length, 0)
  now += 10000
  indicator.show()
  indicator.show()
  assert.equal(animationTimers().length, 1, 'duplicate show events keep a single timer')
  assert.equal(indicator.state.glyph, glyph, 'hidden time does not advance the animation')
  indicator.set('progress', 0)
  assert.equal(indicator.state.isDeterminate, true)
  assert.equal(animationTimers().length, 0)
  indicator.set('progress', null)
  assert.equal(indicator.state.isDeterminate, false)
  assert.equal(animationTimers().length, 1)
  indicator.set('reducedMotion', true)
  assert.equal(animationTimers().length, 0)
  assert.equal(indicator.state.glyph.charCodeAt(0), 0xE000)
  assert.equal(indicator.state.shapeStyle.transform, 'rotate(90deg)')
  indicator.hide()
  indicator.set('reducedMotion', false)
  assert.equal(animationTimers().length, 0, 'mode changes on a hidden page must not restart timers')
  indicator.show()
  assert.equal(animationTimers().length, 1)
  indicator.close()
  indicator.show()
  assert.equal(animationTimers().length, 0, 'detached instances must not restart')
  console.log('PASS page hide/show, mode switches, reduced motion and repeated lifecycle events')
}

{
  const indicator = mount({ reducedMotion: true })
  assert.equal(animationTimers().length, 0)
  for (const size of [0, -1, Number.NaN, Infinity]) {
    indicator.set('size', size)
    assert.equal(indicator.state.style['--md3e-loading-indicator-size'], undefined)
  }
  indicator.set('size', 64)
  assert.equal(indicator.state.style['--md3e-loading-indicator-size'], '64px')
  indicator.set('progress', 0.6)
  assert.equal(indicator.state.percentage, 60, 'reduced motion preserves determinate updates')
  indicator.close()
  console.log('PASS initial static mode, size validation and determinate updates under reduced motion')
}

const template = readFileSync(resolve(output, 'pages/components/loading-indicator/LoadingIndicator.wxml'), 'utf8')
assert.match(template, /aria-role="progressbar"/)
assert.match(template, /aria-valuenow="\{\{isDeterminate \? percentage : undefined\}\}"/)
assert.match(template, /aria-hidden="true"/)
const app = JSON.parse(readFileSync(resolve(output, 'app.json'), 'utf8'))
assert.ok(app.subPackages.some(pkg => pkg.root === 'pages' && pkg.pages.includes('loading-indicator/index')))
console.log('PASS progressbar template contract and generated demo route')
