import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { argv } from 'node:process'
import { compileFunction, createContext } from 'node:vm'

// Exercise emitted native events and Wevu's slot context, without a browser host.
const output = resolve(argv[2] ?? 'dist')
const modules = new Map()
const timers = new Map()
const diagnostics = []
let nextTimer = 0
let native
const context = createContext({
  Behavior: options => options,
  Component: (options) => { native = options },
  console: { ...console, error: (...args) => diagnostics.push(args) },
  setTimeout(callback, delay) {
    const id = ++nextTimer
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
const single = 'SingleChoiceSegmentedButtonRow'
const multiple = 'MultiChoiceSegmentedButtonRow'
const button = 'SegmentedButton'
for (const name of [single, multiple, button]) {
  load(resolve(output, `md3e/segmented-button/${name}.js`))
  definitions[name] = native
  templates[name] = readFileSync(resolve(output, `md3e/segmented-button/${name}.wxml`), 'utf8')
}
load(resolve(output, 'pages/segmented-button/index.js'))
definitions.Demo = native
templates.Demo = readFileSync(resolve(output, 'pages/segmented-button/index.wxml'), 'utf8')

assert.match(templates[single], /aria-role="radiogroup"/)
assert.match(templates[multiple], /aria-role="group"/)
for (const row of [single, multiple]) {
  assert.match(templates[row], /<slot[^>]*bind:__wevu_native_slot_parent=/)
}
assert.match(templates[button], /catchtap="__weapp_vite_inline"/)
assert.match(templates[button], /aria-checked="\{\{selected \? 'true' : 'false'\}\}"/)
assert.match(templates[button], /<slot name="icon"/)
const tapId = templates[button].match(/data-wi-tap="([^"]+)"/)[1]
const disabledBinding = templates[button].match(/\sdisabled="\{\{(\w+)\}\}"/)[1]
const copy = value => value == null ? value : JSON.parse(JSON.stringify(value))

function mount(name, overrides = {}, parent, onEvent) {
  const definition = definitions[name]
  const properties = Object.fromEntries(Object.entries(definition.properties ?? {}).map(([key, prop]) => [key, copy(prop.value ?? null)]))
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
    // Slotted items belong to the page; their group is found by native handshake.
    selectOwnerComponent() { return parent?.owner ?? parent?.instance },
    triggerEvent(name, detail) {
      if (name === '__wevu_native_slot_parent' && parent) {
        detail.resolve(parent.instance)
      }
      if (!name.startsWith('__wevu_')) {
        events.push([name, copy(detail)])
        onEvent?.(name, detail)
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

function dispatchDemo(page, type, detail = {}, index = 0) {
  const camel = value => value.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
  const handlers = [...templates.Demo.matchAll(new RegExp(`data-wi-${type}="([^"]+)"`, 'g'))]
  assert.ok(handlers[index], `the demo binds emitted ${type}`)
  const dataset = { [camel(`wi-${type}`)]: handlers[index][1] }
  if (templates.Demo.includes(`data-wd-${type}="1"`)) {
    dataset[camel(`wd-${type}`)] = '1'
  }
  page.instance.__weapp_vite_inline({ type, currentTarget: { dataset }, target: { dataset }, detail })
}

async function flush() {
  for (let i = 0; i < 8; i++) {
    await Promise.resolve()
  }
}

{
  const group = mount(single, { defaultValue: 0 })
  const a = mount(button, { value: 0, label: '数字 0' }, group)
  const b = mount(button, { value: '0', label: '文本 0' }, group)
  assert.equal(a.state.selected, true)
  assert.equal(b.state.selected, false)
  assert.equal(a.state.role, 'radio')
  b.tap()
  assert.equal(a.state.selected, false)
  assert.equal(b.state.selected, true)
  assert.deepEqual(group.events, [['update-modelvalue', '0'], ['change', '0']])
  assert.equal(b.events[0][0], 'change')
  assert.equal(b.events[0][1], true)
  b.tap()
  assert.equal(group.events.length, 2, 'reselecting a radio never deselects it or repeats change')
  assert.deepEqual(b.events.map(([name]) => name), ['change', 'tap', 'tap'])
  assert.equal(timers.size, 1, 'repeated quick taps share one release timer')
  group.set('defaultValue', 0)
  assert.equal(group.state.selectedValue, '0', 'default values are initial-only')
  a.tap()
  assert.equal(b.state.selected, false)
  assert.equal(group.state.selectedValue, 0, 'number and string values stay distinct')
  for (const [id, timer] of timers) {
    assert.equal(timer.delay, 105)
    timers.delete(id)
    timer.callback()
  }
  assert.equal(a.state.pressed, false)
  a.detach()
  b.detach()
  group.detach()
}

{
  const group = mount(single, { modelValue: 'a', defaultValue: 'b' })
  const a = mount(button, { value: 'a' }, group)
  const b = mount(button, { value: 'b' }, group)
  b.tap()
  assert.equal(a.state.selected, true, 'controlled selection waits for the parent')
  assert.equal(b.state.selected, false)
  assert.deepEqual(group.events, [['update-modelvalue', 'b'], ['change', 'b']])
  group.set('modelValue', 'b')
  assert.equal(b.state.selected, true)
  group.set('modelValue', '')
  assert.equal(a.state.selected, false)
  assert.equal(b.state.selected, false, 'unmatched parent values clear selection')
  assert.equal(group.events.length, 2, 'external updates never emit change')
  b.set('value', '')
  assert.equal(b.state.selected, true, 'changed item values are reactive')
  a.detach()
  b.detach()
  group.detach()
}

{
  const initial = ['a', 'a']
  const group = mount(multiple, { defaultValue: initial })
  const a = mount(button, { value: 'a' }, group)
  const b = mount(button, { value: 'b', icon: 'star' }, group)
  assert.equal(a.state.role, 'checkbox')
  assert.deepEqual(copy(group.state.selectedValues), ['a'])
  b.tap()
  assert.deepEqual(copy(group.state.selectedValues), ['a', 'b'])
  assert.deepEqual(group.events, [['update-modelvalue', ['a', 'b']], ['change', ['a', 'b']]])
  a.tap()
  assert.equal(a.events[0][1], false, 'an item reports its requested checked state')
  b.tap()
  assert.deepEqual(copy(group.state.selectedValues), [], 'multi choice permits clearing the last item')
  assert.deepEqual(initial, ['a', 'a'], 'caller arrays are not mutated')
  group.set('defaultValue', ['b'])
  assert.deepEqual(copy(group.state.selectedValues), [])
  a.detach()
  b.detach()
  group.detach()
}

{
  const values = [0, '0', 0]
  const group = mount(multiple, { modelValue: values, defaultValue: ['ignored'] })
  const a = mount(button, { value: 0 }, group)
  const b = mount(button, { value: '0' }, group)
  a.tap()
  assert.equal(a.state.selected, true)
  assert.deepEqual(group.events, [['update-modelvalue', ['0']], ['change', ['0']]])
  group.set('modelValue', ['0'])
  assert.equal(a.state.selected, false)
  assert.equal(b.state.selected, true)
  group.set('modelValue', [])
  assert.equal(b.state.selected, false)
  assert.deepEqual(values, [0, '0', 0])
  assert.equal(group.events.length, 2)
  a.detach()
  b.detach()
  group.detach()
}

for (const kind of [single, multiple]) {
  const group = mount(kind)
  const a = mount(button, { value: 'a' }, group)
  const b = mount(button, { value: 'b', disabled: true }, group)
  b.tap()
  assert.deepEqual(b.events, [])
  assert.equal(timers.size, 0)
  await flush()
  assert.equal(b.instance.data[disabledBinding], true, 'disabled reaches the native button')
  a.tap()
  assert.equal(a.state.pressed, true)
  group.set('disabled', true)
  assert.equal(a.state.disabled, true)
  assert.equal(a.state.pressed, false)
  assert.equal(timers.size, 0, 'group disable immediately cancels feedback')
  const eventCount = a.events.length
  const groupCount = group.events.length
  a.tap()
  assert.equal(a.events.length, eventCount)
  group.set('disabled', false)
  group.set('readOnly', true)
  b.set('disabled', false)
  b.tap()
  assert.equal(b.events.length, 0)
  assert.equal(group.events.length, groupCount, 'read-only does not emit interaction events')
  group.set('modelValue', kind === single ? 'b' : ['b'])
  assert.equal(b.state.selected, true, 'read-only accepts parent updates')
  group.set('readOnly', false)
  group.set('direction', 'rtl')
  assert.equal(a.state.rtl, true)
  a.tap()
  a.set('disabled', true)
  assert.equal(a.state.pressed, false, 'item disable cancels feedback')
  b.tap()
  b.hide()
  assert.equal(timers.size, 0, 'page hide cancels feedback')
  b.tap()
  b.detach()
  assert.equal(timers.size, 0, 'detaching cancels feedback')
  a.detach()
  group.detach()
}

{
  const outer = mount(single, { defaultValue: 'outer', disabled: true, required: true })
  const inner = mount(multiple, { defaultValue: ['inner'] }, outer)
  const a = mount(button, { value: 'outer' }, outer)
  const b = mount(button, { value: 'outer' }, inner)
  const independent = mount(single)
  const c = mount(button, { value: 'outer' }, independent)
  assert.equal(a.state.required, true)
  assert.equal(b.state.required, false)
  assert.equal(b.state.disabled, false, 'the closest row owns its items')
  b.tap()
  assert.deepEqual(copy(inner.state.selectedValues), ['inner', 'outer'])
  assert.equal(outer.events.length, 0)
  assert.equal(c.state.selected, false, 'independent rows do not share state')
  for (const item of [a, b, c, inner, outer, independent]) {
    item.detach()
  }
}

{
  const page = mount('Demo')
  const row = mount(single, { modelValue: page.state.range }, page, (type, detail) => dispatchDemo(page, type, detail))
  const week = mount(button, { value: 'week' }, row, (type, detail) => dispatchDemo(page, type, detail, type === 'change' ? 1 : 0))
  week.tap()
  assert.equal(page.state.range, 'week', 'a compiled button tap updates the demo v-model')
  assert.equal(page.state.singleChanges, 1)
  assert.equal(page.state.itemChanges, 1)
  assert.equal(page.state.taps, 1)
  row.set('modelValue', page.state.range)
  week.tap()
  assert.equal(page.state.singleChanges, 1)
  assert.equal(page.state.itemChanges, 1)
  assert.equal(page.state.taps, 2)
  const multi = mount(multiple, { modelValue: page.state.filters }, page, (type, detail) => dispatchDemo(page, type, detail, type === 'change' ? 2 : 1))
  const star = mount(button, { value: 'favorites' }, multi)
  star.tap()
  assert.deepEqual(copy(page.state.filters), ['saved', 'favorites'])
  assert.equal(page.state.multipleChanges, 1)
  dispatchDemo(page, 'tap', {}, 1)
  assert.equal(page.state.range, 'day', 'the demo reset button dispatches its handler')
  assert.deepEqual(copy(page.state.filters), [])
  for (const item of [week, star, row, multi, page]) {
    item.detach()
  }
}

assert.equal(timers.size, 0)
assert.deepEqual(diagnostics, [])
assert.throws(() => mount(button, { value: 'orphan' }), /Md3eSegmentedButton must be inside/)
const app = JSON.parse(readFileSync(resolve(output, 'app.json'), 'utf8'))
assert.ok(app.subPackages.some(pkg => pkg.root === 'pages' && pkg.pages.includes('segmented-button/index')))
const page = resolve(output, 'pages/segmented-button/index.json')
for (const component of Object.values(JSON.parse(readFileSync(page, 'utf8')).usingComponents)) {
  const base = component.startsWith('/') ? resolve(output, `.${component}`) : resolve(dirname(page), component)
  const extensions = component.startsWith('/weapp_vite_internal/') ? ['js', 'json', 'wxml'] : ['js', 'json', 'wxml', 'wxss']
  for (const extension of extensions) {
    assert.ok(existsSync(`${base}.${extension}`), `demo component exists: ${component}.${extension}`)
  }
}
console.log('PASS SegmentedButton: compiled tap dispatch, native slot context, single/multiple selection, controlled state, numeric values, disabled/read-only guards, isolated groups, timers, accessibility and demo route')
