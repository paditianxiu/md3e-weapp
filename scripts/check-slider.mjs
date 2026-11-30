import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { argv } from 'node:process'
import { compileFunction, createContext } from 'node:vm'

// Test the emitted component and Wevu's native bridge. Selector queries are
// controlled here to exercise races; real IDE rendering is a separate check.
const modules = new Map()
let native
const context = createContext({
  Behavior: options => options,
  Component: (options) => { native = options },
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
  compileFunction(readFileSync(file, 'utf8'), ['exports', 'require', 'module'], {
    filename: file,
    parsingContext: context,
  })(module.exports, name => load(resolve(dirname(file), name)), module)
  return module.exports
}

const output = resolve(argv[2] ?? 'dist')
load(resolve(output, 'pages/components/slider/Slider.js'))
const sliderDefinition = native
assert.equal(native.properties.modelValue.value, null)
assert.equal(native.properties.defaultValue.value, null)
assert.equal(native.properties.max.value, 1)
assert.equal(native.properties.step.value, 0)
assert.equal(native.properties.showValue.value, true)

async function flush() {
  await Promise.resolve()
  await Promise.resolve()
  await Promise.resolve()
}

const track = { left: 20, top: 30, width: 200, height: 48 }
function touch(clientX, clientY = 50, identifier = 7) {
  return { clientX, clientY, identifier }
}
function event(touches, changedTouches = touches) {
  return { touches, changedTouches }
}

function mount(overrides = {}, definition = native) {
  const properties = Object.fromEntries(Object.entries(definition.properties).map(([key, property]) => [key, property.value]))
  Object.assign(properties, overrides)
  const events = []
  const pending = []
  let queryFails = false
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
      if (queryFails) {
        throw new Error('query unavailable')
      }
      return {
        select(selector) {
          assert.equal(selector, '.md3e-slider__track')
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
    pending,
    state,
    set(key, value) {
      properties[key] = value
      instance.data[key] = value
      definition.observers[key].call(instance, value)
    },
    async measure(rect = track, index = 0) {
      const callback = pending.splice(index, 1)[0]
      assert.ok(callback, 'a native layout query must be pending')
      callback([rect])
      await flush()
    },
    failQueries() { queryFails = true },
    start(point = touch(120)) { state.onTouchStart(event([point])) },
    move(point) { state.onTouchMove(event([point])) },
    end(point) { state.onTouchEnd(event([], [point])) },
    dispatch(input) { instance.__weapp_vite_inline(input) },
    hide() { definition.pageLifetimes.hide.call(instance) },
    show() { definition.pageLifetimes.show.call(instance) },
    resize() { definition.pageLifetimes.resize.call(instance) },
    ready() { definition.lifetimes.ready.call(instance) },
    close() { definition.lifetimes.detached.call(instance) },
  }
}

{
  const slider = mount({ min: 10, max: 110 })
  assert.equal(slider.state.value, 10, 'an omitted value starts at min')
  slider.set('defaultValue', 90)
  assert.equal(slider.state.value, 10, 'defaultValue is initial-only')
  slider.set('modelValue', 70)
  assert.equal(slider.state.value, 70)
  slider.set('max', 50)
  assert.equal(slider.state.value, 50)
  slider.set('modelValue', Number.NaN)
  assert.equal(slider.state.value, 10)
  slider.set('modelValue', Infinity)
  assert.equal(slider.state.value, 50)
  slider.set('modelValue', -Infinity)
  assert.equal(slider.state.value, 10)
  assert.deepEqual(slider.events, [], 'external updates never emit changes')
  slider.close()
  const initial = mount({ defaultValue: 75, max: 100, step: 10 })
  assert.equal(initial.state.value, 70, 'equal-distance stops choose the smaller value')
  initial.set('max', 50)
  assert.equal(initial.state.value, 50)
  initial.set('min', 60)
  assert.equal(initial.state.value, 60)
  assert.equal(initial.state.canInteract, false)
  initial.close()
  console.log('PASS native defaults, initial and controlled values, steps, invalid values and range changes')
}

{
  const slider = mount({ max: 100, step: 10 })
  slider.start(touch(60))
  assert.equal(slider.state.dragging, true)
  await slider.measure()
  assert.equal(slider.state.value, 20)
  slider.move(touch(60))
  slider.move(touch(120))
  slider.end(touch(160))
  assert.equal(slider.state.value, 70, 'touchend uses the final coordinate')
  assert.equal(slider.state.dragging, false)
  assert.deepEqual(slider.events, [
    ['update-modelvalue', 20],
    ['change', 20],
    ['update-modelvalue', 50],
    ['change', 50],
    ['update-modelvalue', 70],
    ['change', 70],
    ['change-end', 70],
  ])
  slider.close()
  const stationary = mount({ defaultValue: 0.5 })
  stationary.start()
  await stationary.measure()
  stationary.move(touch(120))
  stationary.end(touch(120))
  assert.deepEqual(stationary.events, [], 'unchanged taps and moves emit nothing')
  stationary.start(touch(-100))
  await stationary.measure()
  stationary.end(touch(500))
  assert.equal(stationary.state.value, 1, 'dragging outside the track clamps to endpoints')
  stationary.close()
  console.log('PASS press/move/release, event order, deduplication and clamping')
}

{
  const slider = mount({ modelValue: 0.25 })
  slider.start()
  await slider.measure()
  assert.equal(slider.state.value, 0.25, 'controlled values wait for their parent')
  slider.move(touch(120))
  assert.deepEqual(slider.events, [['update-modelvalue', 0.5], ['change', 0.5]])
  slider.set('modelValue', 0.5)
  slider.end(touch(120))
  assert.equal(slider.state.value, 0.5)
  assert.deepEqual(slider.events.at(-1), ['change-end', 0.5])
  slider.close()
  const fast = mount()
  fast.start(touch(40))
  fast.move(touch(80))
  fast.end(touch(170))
  assert.equal(fast.events.length, 0, 'a quick gesture waits for the native measurement')
  await fast.measure()
  assert.deepEqual(fast.events, [['update-modelvalue', 0.75], ['change', 0.75], ['change-end', 0.75]])
  assert.equal(fast.state.dragging, false)
  fast.close()
  console.log('PASS controlled parent feedback and touchend before an asynchronous query returns')
}

for (const cancel of [
  slider => slider.state.cancelInteraction(),
  slider => slider.set('disabled', true),
  slider => slider.set('orientation', 'vertical'),
  slider => slider.set('size', 'xl'),
  slider => slider.set('max', 2),
  slider => slider.hide(),
  slider => slider.close(),
]) {
  const slider = mount()
  slider.start()
  cancel(slider)
  await slider.measure()
  slider.end(touch(200))
  assert.equal(slider.state.value, 0, 'cancelled pending measurements cannot change the value')
  assert.equal(slider.state.dragging, false)
  assert.deepEqual(slider.events, [])
  slider.close()
}
{
  const slider = mount()
  slider.start()
  await slider.measure()
  slider.state.cancelInteraction()
  slider.end(touch(180))
  assert.equal(slider.state.value, 0.5, 'cancellation preserves the last change')
  assert.equal(slider.events.some(([name]) => name === 'change-end'), false)
  slider.hide()
  slider.start()
  assert.equal(slider.pending.length, 0, 'hidden pages cannot start new gestures')
  slider.show()
  await flush()
  await slider.measure()
  slider.start(touch(140))
  slider.end(touch(140))
  await slider.measure()
  assert.deepEqual(slider.events.at(-1), ['change-end', 0.6])
  slider.close()
  console.log('PASS cancellation, config updates, hide/show, disabled and detach races')
}

{
  const slider = mount()
  slider.ready()
  slider.start(touch(60))
  slider.ready()
  assert.equal(slider.pending.length, 2, 'background measurements do not displace an active gesture')
  await slider.measure({ ...track, left: 100 })
  assert.equal(slider.events.length, 0, 'a stale background result cannot complete a gesture')
  slider.start(touch(180))
  await slider.measure()
  assert.equal(slider.events.length, 0, 'a superseded gesture result is ignored')
  await slider.measure()
  assert.equal(slider.state.value, 0.8)
  slider.end(touch(180))
  slider.start(touch(180))
  await slider.measure({ ...track, left: 100 })
  assert.equal(slider.state.value, 0.4, 'each press remeasures after viewport movement')
  slider.resize()
  slider.end(touch(200))
  await slider.measure()
  assert.equal(slider.events.filter(([name]) => name === 'change-end').length, 1)
  slider.close()
  console.log('PASS stale results, repeated presses, page scroll and resize cancellation')
}

for (const rect of [null, { ...track, width: 0 }, { ...track, width: Infinity }]) {
  const slider = mount()
  slider.start()
  slider.end(touch(180))
  await slider.measure(rect)
  assert.equal(slider.state.dragging, false)
  assert.deepEqual(slider.events, [])
  slider.close()
}
{
  const slider = mount()
  slider.failQueries()
  slider.start()
  await flush()
  assert.equal(slider.state.dragging, false)
  assert.deepEqual(slider.events, [])
  slider.close()
  const fingers = mount()
  fingers.state.onTouchStart(event([touch(60), touch(120, 50, 8)]))
  assert.equal(fingers.pending.length, 0)
  fingers.start()
  fingers.state.onTouchMove(event([touch(120), touch(140, 50, 8)]))
  await fingers.measure()
  assert.deepEqual(fingers.events, [])
  fingers.start()
  fingers.move(touch(120, 50, 8))
  await fingers.measure()
  assert.deepEqual(fingers.events, [], 'a different touch identifier cancels dragging')
  fingers.start()
  await fingers.measure()
  fingers.end(touch(180, 50, 8))
  assert.equal(fingers.state.dragging, true, 'unrelated touchend is ignored')
  fingers.end(touch(180))
  assert.deepEqual(fingers.events.at(-1), ['change-end', 0.8])
  fingers.close()
  console.log('PASS failed queries, zero track size, multiple touches and touch identifiers')
}

{
  const rtl = mount({ direction: 'rtl' })
  rtl.start(touch(60))
  await rtl.measure()
  rtl.end(touch(60))
  assert.equal(rtl.state.value, 0.8)
  assert.equal(rtl.state.axis, 'right')
  rtl.close()
  const vertical = mount({ orientation: 'vertical', direction: 'rtl' })
  vertical.start(touch(40, 80))
  await vertical.measure({ ...track, width: 48, height: 200 })
  vertical.end(touch(40, 80))
  assert.equal(vertical.state.value, 0.75)
  assert.equal(vertical.state.axis, 'bottom')
  vertical.close()
  const dense = mount({ max: 100, step: 0.001, size: 'm', icon: 'volume_up' })
  dense.ready()
  await dense.measure({ ...track, width: 1000 })
  assert.ok(dense.state.ticks.length <= 101, 'dense steps have bounded rendering cost')
  assert.equal(dense.state.layout.icon.active, false)
  dense.set('modelValue', 50)
  assert.equal(dense.state.layout.icon.active, true)
  dense.set('variant', 'centered')
  assert.equal(dense.state.layout.icon, undefined)
  for (const [size, trackSize, thumbSize] of [['xs', 16, 44], ['s', 24, 44], ['m', 40, 44], ['l', 56, 68], ['xl', 96, 108]]) {
    dense.set('size', size)
    assert.equal(dense.state.style['--md3e-slider-track-size'], `${trackSize}px`)
    assert.equal(dense.state.style['--md3e-slider-thumb-size'], `${thumbSize}px`)
  }
  dense.set('valueText', '静音')
  assert.equal(dense.state.valueLabel, '静音')
  dense.close()
  console.log('PASS vertical/RTL coordinates, five sizes, icon placement, centered variant and dense scales')
}

const template = readFileSync(resolve(output, 'pages/components/slider/Slider.wxml'), 'utf8')
assert.match(template, /aria-role="slider"/)
assert.match(template, /aria-valuenow="\{\{value\}\}"/)
assert.match(template, /catchtouchmove=/)
assert.match(template, /bindtouchcancel=/)
const app = JSON.parse(readFileSync(resolve(output, 'app.json'), 'utf8'))
assert.ok(app.subPackages.some(pkg => pkg.root === 'pages' && pkg.pages.includes('slider/index')))
console.log('PASS slider template semantics, native touch bindings and generated demo route')

{
  const pageTemplate = readFileSync(resolve(output, 'pages/loading-indicator/index.wxml'), 'utf8')
  const sliderTag = pageTemplate.match(/<md3e-slider\b[^>]*>/)?.[0]
  assert.ok(sliderTag, 'the loading demo uses Md3eSlider')
  assert.match(sliderTag, /model-value="\{\{progress\}\}"/)
  assert.match(sliderTag, /bind:update-modelvalue="__weapp_vite_inline"/)
  assert.match(pageTemplate, /progress="\{\{progress \/ 100\}\}"/)
  const inlineId = sliderTag.match(/data-wi-update-modelvalue="([^"]+)"/)?.[1]
  assert.ok(inlineId)
  assert.match(sliderTag, /data-wd-update-modelvalue="1"/)
  load(resolve(output, 'pages/loading-indicator/index.js'))
  const page = mount()
  assert.equal(page.state.progress, 40)
  const slider = mount({ modelValue: page.state.progress, max: 100, step: 1 }, sliderDefinition)
  let sent = 0
  function syncProgress() {
    for (const [name, detail] of slider.events.slice(sent)) {
      if (name === 'update-modelvalue') {
        page.dispatch({
          type: name,
          detail,
          currentTarget: { dataset: { wiUpdateModelvalue: inlineId, wdUpdateModelvalue: '1' } },
        })
        assert.equal(typeof page.state.progress, 'number', 'the native event detail stays a number')
        slider.set('modelValue', page.state.progress)
      }
    }
    sent = slider.events.length
  }
  slider.start(touch(170))
  await slider.measure()
  syncProgress()
  assert.equal(page.state.progress, 75, 'the demo updates during dragging')
  slider.move(touch(220))
  syncProgress()
  assert.equal(page.state.progress, 100)
  slider.end(touch(20))
  syncProgress()
  assert.equal(page.state.progress, 0, 'the demo supports both progress endpoints')
  slider.close()
  page.close()
  console.log('PASS LoadingIndicator demo v-model: compiled numeric events update progress during dragging')
}
