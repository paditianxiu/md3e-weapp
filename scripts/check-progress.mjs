import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { argv } from 'node:process'
import { compileFunction, createContext } from 'node:vm'

// Exercise emitted native registrations with a fake clock and layout bridge.
// These checks do not substitute for rendering in the real WeChat IDE.
const modules = new Map()
const timers = new Map()
let native
let now = 5000
let nextTimer = 0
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
const definitions = []
for (const [folder, name] of [['linear-progress', 'LinearProgress'], ['circular-progress', 'CircularProgress']]) {
  load(resolve(output, `pages/components/${folder}/${name}.js`))
  assert.equal(native.properties.value.value, null, 'an omitted value must stay indeterminate')
  assert.equal(native.properties.amplitude.value, null, 'an omitted amplitude must remain automatic')
  assert.equal(native.properties.waveSpeed.value, null, 'an omitted speed must animate')
  definitions.push({ name, folder, native })
}

function mount(definition, overrides = {}) {
  const properties = Object.fromEntries(Object.entries(definition.properties).map(([key, property]) => [key, property.value]))
  Object.assign(properties, overrides)
  const events = []
  const pending = []
  const instance = {
    ...definition.methods,
    properties,
    data: { ...definition.data, ...properties },
    setData(patch, callback) {
      Object.assign(this.data, patch)
      callback?.()
    },
    triggerEvent(name, detail) {
      if (!name.startsWith('__wevu_')) {
        events.push([name, detail])
      }
    },
    createSelectorQuery() {
      return {
        select(selector) {
          assert.equal(selector, '.md3e-linear-progress')
          return this
        },
        boundingClientRect() { return this },
        exec(callback) { pending.push(callback) },
      }
    },
  }
  definition.lifetimes.created.call(instance)
  definition.lifetimes.attached.call(instance)
  const bindings = definition.methods.__weapp_vite_resolvePublicInstance.call(instance)
  const state = new Proxy(bindings, {
    get(target, key) {
      const value = target[key]
      return value && typeof value === 'object' && 'value' in value ? value.value : value
    },
  })
  return {
    events,
    state,
    set(key, value) {
      properties[key] = value
      instance.data[key] = value
      definition.observers[key].call(instance, value)
    },
    async measure(width) {
      definition.lifetimes.ready.call(instance)
      pending.pop()([{ width }])
      await Promise.resolve()
      await Promise.resolve()
    },
    hide() { definition.pageLifetimes.hide.call(instance) },
    show() { definition.pageLifetimes.show.call(instance) },
    close() { definition.lifetimes.detached.call(instance) },
  }
}

const animationTimers = () => [...timers].filter(([, timer]) => timer.delay === 33)
function advance(milliseconds) {
  now += milliseconds
  const [id, timer] = animationTimers()[0] ?? []
  assert.ok(timer, 'an animation frame must be scheduled')
  timers.delete(id)
  timer.callback()
}
function near(actual, expected, message) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `${message}: ${actual} != ${expected}`)
}

for (const { name, folder, native: definition } of definitions) {
  const indicator = mount(definition)
  assert.equal(indicator.state.determinate, false)
  assert.equal(animationTimers().length, 1)
  advance(1000)
  assert.equal(indicator.state.elapsed, 1000)
  assert.equal(animationTimers().length, 1)
  indicator.hide()
  const frozen = indicator.state.elapsed
  assert.equal(animationTimers().length, 0)
  now += 10000
  indicator.show()
  indicator.show()
  assert.equal(animationTimers().length, 1)
  advance(33)
  assert.equal(indicator.state.elapsed, frozen + 33, 'hidden time never advances the animation')
  indicator.set('value', 0)
  assert.equal(indicator.state.determinate, true)
  assert.equal(indicator.state.displayed, 0)
  assert.equal(animationTimers().length, 0)
  indicator.set('value', null)
  assert.equal(animationTimers().length, 1, `${name} null mode: determinate=${indicator.state.determinate}, value=${indicator.state.props?.value}`)
  indicator.close()
  indicator.show()
  assert.equal(animationTimers().length, 0)

  for (const [value, expected] of [[0, 0], [0.4, 0.4], [1, 1], [-3, 0], [7, 1], [Number.NaN, 0], [Infinity, 1], [-Infinity, 0]]) {
    const item = mount(definition, { value })
    assert.equal(item.state.determinate, true)
    assert.equal(item.state.percentage, expected * 100)
    assert.equal(item.state.displayed, expected)
    assert.equal(animationTimers().length, 0)
    item.close()
  }

  const spring = mount(definition, { value: 0 })
  spring.set('value', 1)
  assert.equal(spring.state.percentage, 100, 'accessibility reflects the requested value immediately')
  advance(200)
  const omega = Math.sqrt(50)
  const initial = 1 - (1 + omega * 0.2) * Math.exp(-omega * 0.2)
  near(spring.state.displayed, initial, 'critical spring position')
  const velocity = 50 * 0.2 * Math.exp(-omega * 0.2)
  spring.set('value', 0.2)
  advance(100)
  const offset = initial - 0.2
  near(spring.state.displayed, 0.2 + (offset + (velocity + omega * offset) * 0.1) * Math.exp(-omega * 0.1), 'retargeted spring preserves velocity')
  advance(3000)
  assert.equal(spring.state.displayed, 0.2)
  assert.equal(animationTimers().length, 0, 'settled determinate indicators stop scheduling')
  spring.close()

  const wave = mount(definition, { value: 0.5, shape: 'wavy' })
  assert.equal(wave.state.amplitudeIndex, 20)
  advance(100)
  near(wave.state.phase, name === 'LinearProgress' ? 0.1 : 0.1 / 9, 'default wavelength travel')
  wave.set('waveSpeed', 0)
  assert.equal(animationTimers().length, 0)
  wave.set('amplitude', 0.5)
  advance(33)
  advance(500)
  assert.equal(wave.state.amplitudeIndex, 10)
  assert.equal(animationTimers().length, 0)
  wave.set('waveSpeed', 15)
  assert.equal(animationTimers().length, 1)
  wave.set('reducedMotion', true)
  assert.equal(animationTimers().length, 0)
  assert.equal(wave.state.phase, 0)
  wave.set('value', 1)
  assert.equal(wave.state.displayed, 1, 'reduced motion skips the spring')
  wave.set('amplitude', null)
  assert.equal(wave.state.amplitudeIndex, 0, 'the end of a determinate wave is flat')
  wave.hide()
  wave.set('value', null)
  wave.set('reducedMotion', false)
  assert.equal(animationTimers().length, 0)
  wave.show()
  assert.equal(animationTimers().length, 1)
  assert.deepEqual(wave.events, [], 'progress displays never emit input events')
  wave.close()

  const reduced = mount(definition, { shape: 'wavy', reducedMotion: true })
  assert.equal(animationTimers().length, 0)
  assert.equal(reduced.state.determinate, false)
  if (name === 'LinearProgress') {
    assert.ok(reduced.state.waves.length > 0, 'reduced motion retains a visible indeterminate indicator')
  }
  else {
    assert.ok(reduced.state.geometry.layers.some(layer => layer.kind === 'indicator'))
  }
  reduced.close()

  const template = readFileSync(resolve(output, `pages/components/${folder}/${name}.wxml`), 'utf8')
  assert.match(template, /aria-role="progressbar"/)
  assert.match(template, /aria-valuenow="\{\{determinate \? percentage : undefined\}\}"/)
  assert.match(template, /aria-hidden="true"/)
  const styles = readFileSync(resolve(output, `pages/components/${folder}/${name}.wxss`), 'utf8')
  assert.match(styles, /data:font\/woff2;base64,/, 'the compiled component contains its vector font')
  console.log(`PASS ${name}: modes, clamping, spring interruption, waves, lifecycle cleanup and native accessibility`)
}

{
  const linear = mount(definitions[0].native, { value: 0.5, shape: 'wavy', reducedMotion: true })
  await linear.measure(320)
  assert.equal(linear.state.width, 320)
  assert.ok(linear.state.bars.every(part => Number.parseFloat(part.style.left) >= 0))
  linear.set('thickness', 'thick')
  assert.equal(linear.state.height, 14)
  assert.equal(linear.state.stroke, 8)
  linear.set('value', 1)
  assert.equal(linear.state.stop, undefined, 'the wavy stop disappears at completion')
  linear.set('shape', 'flat')
  assert.ok(linear.state.stop, 'the flat indicator keeps its reference stop marker')
  linear.close()
  const circular = mount(definitions[1].native, { value: 0, reducedMotion: true })
  assert.equal(circular.state.geometry.layers.length, 1)
  assert.equal(circular.state.geometry.layers[0].kind, 'track')
  assert.equal(circular.state.geometry.layers[0].full, true)
  circular.set('value', 1)
  assert.equal(circular.state.geometry.layers.length, 1)
  assert.equal(circular.state.geometry.layers[0].kind, 'indicator')
  assert.equal(circular.state.geometry.layers[0].full, true)
  circular.set('shape', 'wavy')
  assert.equal(circular.state.geometry.size, 48)
  circular.set('thickness', 'thick')
  assert.equal(circular.state.geometry.size, 52)
  circular.set('size', 104)
  assert.equal(circular.state.style['--md3e-progress-stroke'], '16px')
  circular.close()
  console.log('PASS responsive linear layout, thickness/size updates, zero/full circular paths and stop markers')
}

const app = JSON.parse(readFileSync(resolve(output, 'app.json'), 'utf8'))
assert.ok(app.subPackages.some(pkg => pkg.root === 'pages' && pkg.pages.includes('progress/index')))
const demo = JSON.parse(readFileSync(resolve(output, 'pages/progress/index.json'), 'utf8'))
assert.equal(demo.usingComponents['md3e-linear-progress'], '/pages/components/linear-progress/LinearProgress')
assert.equal(demo.usingComponents['md3e-circular-progress'], '/pages/components/circular-progress/CircularProgress')
assert.equal(demo.usingComponents['md3e-slider'], '/pages/components/slider/Slider')
assert.equal(animationTimers().length, 0)
console.log('PASS demo route, progress component registrations and Slider integration')
