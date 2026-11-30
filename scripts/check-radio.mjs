import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { argv } from 'node:process'
import { compileFunction, createContext } from 'node:vm'

// Exercise emitted components and the real Wevu slot/context/event bridge.
// Native layout, accessibility output and painting still require IDE checks.
const output = resolve(argv[2] ?? 'dist')
const modules = new Map()
const timers = new Map()
const diagnostics = []
let timerId = 0
let native
const context = createContext({
  Behavior: options => options,
  Component: (options) => { native = options },
  console: { ...console, error: (...args) => diagnostics.push(args) },
  setTimeout(callback, delay) {
    const id = ++timerId
    timers.set(id, { callback, delay })
    return id
  },
  clearTimeout(id) { timers.delete(id) },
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
const definitions = {}
const templates = {}
for (const name of ['RadioGroup', 'Radio']) {
  load(resolve(output, `md3e/radio/${name}.js`))
  definitions[name] = native
  templates[name] = readFileSync(resolve(output, `md3e/radio/${name}.wxml`), 'utf8')
}
assert.match(templates.RadioGroup, /aria-role="radiogroup"/)
assert.match(templates.RadioGroup, /aria-orientation="\{\{orientation\}\}"/)
assert.match(templates.RadioGroup, /<slot[^>]*bind:__wevu_native_slot_parent=/)
assert.match(templates.Radio, /aria-role="radio"/)
assert.match(templates.Radio, /aria-checked="\{\{selected \? 'true' : 'false'\}\}"/)
assert.match(templates.Radio, /catchtap="__weapp_vite_inline"/)
assert.match(templates.Radio, /label\|\|vueSlots&&vueSlots.default/, 'icon-only radios do not render an empty label')
const tapId = templates.Radio.match(/data-wi-tap="([^"]+)"/)[1]
const disabledBinding = templates.Radio.match(/\sdisabled="\{\{(\w+)\}\}"/)[1]
const copy = value => value == null ? value : JSON.parse(JSON.stringify(value))
async function flush() {
  for (let i = 0; i < 8; i++) {
    await Promise.resolve()
  }
}

function mount(name, overrides = {}, parent) {
  const definition = definitions[name]
  const properties = Object.fromEntries(Object.entries(definition.properties).map(([key, prop]) => [key, copy(prop.value ?? null)]))
  Object.assign(properties, overrides)
  const events = []
  const instance = {
    ...definition.methods,
    properties,
    data: { ...definition.data, ...properties },
    setData(patch, callback) {
      Object.assign(this.data, patch)
      callback?.()
    },
    // A slotted Radio was declared by the page, not by its RadioGroup. Force
    // the native handshake to find the nearest actual slot provider.
    selectOwnerComponent() { return parent?.owner ?? parent?.instance },
    triggerEvent(name, detail) {
      if (name === '__wevu_native_slot_parent' && parent) {
        detail.resolve(parent.instance)
      }
      if (!name.startsWith('__wevu_')) {
        events.push([name, copy(detail)])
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
    state,
    instance,
    events,
    owner: parent?.owner ?? parent?.instance,
    set(key, value) {
      properties[key] = value
      instance.data[key] = value
      definition.observers[key].call(instance, value)
    },
    tap() {
      const dataset = { wiTap: tapId }
      instance.__weapp_vite_inline({ type: 'tap', currentTarget: { dataset }, target: { dataset }, detail: {} })
    },
    hide() { definition.pageLifetimes.hide.call(instance) },
    detach() { definition.lifetimes.detached.call(instance) },
  }
}

{
  const group = mount('RadioGroup')
  const a = mount('Radio', { value: 'a', label: 'A' }, group)
  const b = mount('Radio', { value: 'b' }, group)
  assert.equal(a.state.selected, false)
  assert.equal(b.state.selected, false)
  b.tap()
  assert.equal(b.state.selected, true)
  assert.equal(a.state.selected, false)
  assert.deepEqual(group.events, [['update-modelvalue', 'b'], ['change', 'b']])
  assert.deepEqual(b.events.map(([name]) => name), ['change', 'tap'])
  const before = group.events.length
  b.tap()
  assert.equal(b.state.selected, true, 'tapping a selected radio never clears it')
  assert.equal(group.events.length, before, 'no duplicate selection changes')
  assert.deepEqual(b.events.map(([name]) => name), ['change', 'tap', 'tap'])
  assert.equal(timers.size, 1, 'quick repeated taps replace their release timer')
  assert.equal(b.state.pressed, true)
  for (const [id, timer] of timers) {
    assert.equal(timer.delay, 105)
    timers.delete(id)
    timer.callback()
  }
  assert.equal(b.state.pressed, false)
  a.tap()
  assert.equal(a.state.selected, true)
  assert.equal(b.state.selected, false, 'selection is exclusive within a group')
  group.set('defaultValue', 'b')
  assert.equal(group.state.selectedValue, 'a', 'default values are initial-only')
  a.detach()
  b.detach()
  group.detach()
}

{
  const group = mount('RadioGroup', { modelValue: 'a', defaultValue: 'b' })
  const a = mount('Radio', { value: 'a' }, group)
  const b = mount('Radio', { value: 'b' }, group)
  b.tap()
  assert.equal(a.state.selected, true, 'controlled state waits for parent feedback')
  assert.equal(b.state.selected, false)
  assert.deepEqual(group.events, [['update-modelvalue', 'b'], ['change', 'b']])
  group.set('modelValue', 'b')
  assert.equal(a.state.selected, false)
  assert.equal(b.state.selected, true)
  group.set('modelValue', '')
  assert.equal(a.state.selected, false)
  assert.equal(b.state.selected, false, 'an unmatched controlled value clears selection')
  assert.equal(group.events.length, 2, 'external value updates emit no change')
  b.set('value', '')
  assert.equal(b.state.selected, true, 'a changed item value is compared reactively')
  a.detach()
  b.detach()
  group.detach()
}

{
  const group = mount('RadioGroup', { defaultValue: 0 })
  const number = mount('Radio', { value: 0 }, group)
  const string = mount('Radio', { value: '0' }, group)
  assert.equal(number.state.selected, true, 'zero is a valid initial value')
  assert.equal(string.state.selected, false)
  string.tap()
  assert.equal(group.state.selectedValue, '0')
  assert.equal(number.state.selected, false)
  number.tap()
  assert.equal(group.state.selectedValue, 0)
  assert.equal(string.state.selected, false, 'numeric and string values stay distinct')
  number.detach()
  string.detach()
  group.detach()
}

{
  const group = mount('RadioGroup', { defaultValue: 'a', required: true, invalid: true })
  const a = mount('Radio', { value: 'a' }, group)
  const b = mount('Radio', { value: 'b', disabled: true }, group)
  assert.equal(a.state.vertical, true)
  assert.equal(a.state.required, true)
  assert.equal(a.state.invalid, true)
  b.tap()
  assert.equal(b.events.length, 0)
  assert.equal(group.events.length, 0)
  assert.equal(timers.size, 0, 'disabled items do not start press feedback')
  await flush()
  assert.equal(b.instance.data[disabledBinding], true, 'computed disabled reaches the native button')
  a.tap()
  assert.equal(a.state.pressed, true)
  group.set('disabled', true)
  assert.equal(a.state.disabled, true)
  assert.equal(a.state.pressed, false)
  assert.equal(timers.size, 0, 'disabling the group clears pending press feedback')
  const before = a.events.length
  a.tap()
  assert.equal(a.events.length, before)
  group.set('disabled', false)
  group.set('readOnly', true)
  b.set('disabled', false)
  b.tap()
  assert.equal(b.events.length, 0)
  assert.equal(group.events.length, 0, 'read-only groups reject selection changes')
  assert.equal(b.state.readOnly, true)
  assert.equal(b.state.canSelect, false)
  group.set('modelValue', 'b')
  assert.equal(b.state.selected, true, 'read-only still accepts parent value updates')
  group.set('readOnly', false)
  group.set('invalid', false)
  group.set('required', false)
  group.set('orientation', 'horizontal')
  assert.equal(a.state.vertical, false)
  assert.equal(a.state.required, false)
  assert.equal(a.state.invalid, false)
  b.tap()
  b.hide()
  assert.equal(b.state.pressed, false)
  assert.equal(timers.size, 0, 'page hide clears press timers')
  a.tap()
  a.detach()
  assert.equal(timers.size, 0, 'detaching clears press timers')
  b.detach()
  group.detach()
}

{
  const outer = mount('RadioGroup', { defaultValue: 'outer', disabled: true })
  const inner = mount('RadioGroup', { defaultValue: 'inner', orientation: 'horizontal' }, outer)
  const outerRadio = mount('Radio', { value: 'outer' }, outer)
  const innerRadio = mount('Radio', { value: 'outer' }, inner)
  assert.equal(innerRadio.state.disabled, false, 'the nearest group owns disabled state')
  assert.equal(innerRadio.state.vertical, false)
  assert.equal(innerRadio.state.selected, false)
  innerRadio.tap()
  assert.equal(inner.state.selectedValue, 'outer')
  assert.equal(outerRadio.state.selected, true)
  assert.equal(outer.events.length, 0, 'nested groups do not write to their outer group')
  const independent = mount('RadioGroup', { defaultValue: 'separate' })
  const independentRadio = mount('Radio', { value: 'outer' }, independent)
  assert.equal(independentRadio.state.selected, false, 'separate groups do not share state')
  independentRadio.tap()
  assert.equal(independent.state.selectedValue, 'outer')
  assert.equal(inner.events.length, 2)
  for (const wrapper of [independentRadio, innerRadio, outerRadio, independent, inner, outer]) {
    wrapper.detach()
  }
}

assert.equal(timers.size, 0, 'all component timers are released')
assert.deepEqual(diagnostics, [], 'normal usage emits no runtime diagnostics')
assert.throws(() => mount('Radio', { value: 'orphan' }), /Md3eRadio must be inside Md3eRadioGroup/)
const app = JSON.parse(readFileSync(resolve(output, 'app.json'), 'utf8'))
assert.ok(app.subPackages.some(pkg => pkg.root === 'pages' && pkg.pages.includes('radio/index')))
const page = resolve(output, 'pages/radio/index.json')
for (const component of Object.values(JSON.parse(readFileSync(page, 'utf8')).usingComponents)) {
  const base = component.startsWith('/') ? resolve(output, `.${component}`) : resolve(dirname(page), component)
  for (const extension of ['js', 'json', 'wxml', 'wxss']) {
    assert.ok(existsSync(`${base}.${extension}`), `demo component exists: ${component}.${extension}`)
  }
}
console.log('PASS Radio / RadioGroup: compiled tap dispatch, native slot context, exclusive selection, controlled state, disabled/read-only guards, nested/independent groups, timers, accessibility bindings and demo route')
