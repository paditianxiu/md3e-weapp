import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { argv } from 'node:process'
import { compileFunction, createContext } from 'node:vm'
import ts from 'typescript'

// Exercise emitted native components, including actual Wevu provide/inject and
// native slot-parent handshakes. This does not simulate WeChat layout or paint.
const modules = new Map()
let native
let nextTimer = 0
const timers = new Map()
function runTimers(delay) {
  for (const [id, timer] of timers) {
    if (timer.delay === delay) {
      timers.delete(id)
      timer.callback()
    }
  }
}
const context = createContext({
  Behavior: options => options,
  Component: (options) => { native = options },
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
const definitions = {}
const templates = {}
for (const name of ['MenuTrigger', 'Menu', 'MenuSection', 'MenuItem']) {
  load(resolve(output, `md3e/menu/${name}.js`))
  definitions[name] = native
  templates[name] = readFileSync(resolve(output, `md3e/menu/${name}.wxml`), 'utf8')
}
const wxml = templates.MenuTrigger
assert.match(wxml, /<block wx:if="\{\{mounted\}\}">\s*<page-container\b/, 'the native container itself must be conditional; hidden containers still occupy the single page host')
assert.match(wxml, /capture-bind:tap=/, 'stopped button taps are received at capture phase')
assert.match(wxml, /scroll-view[^>]*style=/, 'native scroll height is bound in the emitted template')
assert.match(wxml, /name="trigger"/, 'custom trigger content remains a named native slot')
function dispatchNative(wrapper, name, type, index = 0) {
  const bindings = [...templates[name].matchAll(new RegExp(`data-wi-${type}="([^"]+)"`, 'g'))]
  assert.ok(bindings[index], `${name} has a compiled ${type} handler`)
  const dataset = { [`wi${type[0].toUpperCase()}${type.slice(1)}`]: bindings[index][1] }
  wrapper.dispatch({ type, currentTarget: { dataset }, target: { dataset }, detail: {} })
}
const copy = value => JSON.parse(JSON.stringify(value))
async function flush() {
  for (let i = 0; i < 8; i++) {
    await Promise.resolve()
  }
}
const defaults = {
  '.md3e-menu-trigger__anchor': { left: 20, top: 80, width: 80, height: 40 },
  '.md3e-menu-trigger__content': { left: 0, top: 0, width: 240, height: 150 },
  '.md3e-menu-trigger__window': { left: 0, top: 0, width: 375, height: 667 },
}
function mount(name, overrides = {}, parent) {
  const definition = definitions[name]
  const properties = Object.fromEntries(Object.entries(definition.properties).map(([key, property]) => [key, copy(property.value ?? null)]))
  Object.assign(properties, overrides)
  const events = []
  const pending = []
  let fails = false
  const instance = {
    ...definition.methods,
    properties,
    data: { ...definition.data, ...properties },
    setData(patch, callback) {
      Object.assign(this.data, patch)
      callback?.()
    },
    // Use a different declaration owner so the slot handshake must select the
    // closest slot provider, rather than accidentally inheriting from owner.
    selectOwnerComponent() { return parent?.owner ?? parent?.instance },
    triggerEvent(name, detail) {
      if (name === '__wevu_native_slot_parent' && parent) {
        detail.resolve(parent.instance)
      }
      if (!name.startsWith('__wevu_')) {
        events.push([name, copy(detail ?? null)])
      }
    },
    createSelectorQuery() {
      if (fails) {
        throw new Error('query unavailable')
      }
      let selector
      return {
        select(value) {
          selector = value
          return this
        },
        boundingClientRect() { return this },
        exec(callback) { pending.push({ selector, callback }) },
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
    instance,
    state,
    events,
    pending,
    owner: parent?.owner ?? parent?.instance,
    set(key, value) {
      properties[key] = value
      instance.data[key] = value
      definition.observers[key].call(instance, value)
    },
    async measure(rects = {}) {
      await flush()
      const queries = pending.splice(0)
      assert.ok(queries.length, 'native layout queries must be pending')
      for (const { selector, callback } of queries) {
        callback([Object.hasOwn(rects, selector) ? rects[selector] : defaults[selector]])
      }
      await flush()
    },
    failQueries() { fails = true },
    dispatch(input) { instance.__weapp_vite_inline(input) },
    hide() { definition.pageLifetimes.hide.call(instance) },
    show() { definition.pageLifetimes.show.call(instance) },
    resize() { definition.pageLifetimes.resize.call(instance) },
    ready() { definition.lifetimes.ready.call(instance) },
    detach() { definition.lifetimes.detached.call(instance) },
  }
}
{
  const menu = mount('Menu', { selectionMode: 'single', defaultValue: ['a', 'a', 'b'], disallowEmptySelection: true })
  const section = mount('MenuSection', {}, menu)
  const a = mount('MenuItem', { value: 'a', checkedIcon: 'check' }, section)
  const b = mount('MenuItem', { value: 'b', icon: 'edit', checkedIcon: 'done' }, section)
  assert.equal(menu.state.sections.length, 1)
  assert.equal(a.state.selected, true, 'native slotted descendants inject the closest Menu')
  assert.equal(a.state.first, true)
  assert.equal(a.state.last, false)
  assert.equal(b.state.last, true)
  assert.equal(a.state.role, 'menuitemradio')
  a.state.onTap({})
  assert.deepEqual(menu.events, [['action', 'a']], 'last required selection stays selected but still activates')
  b.state.onTap({})
  assert.deepEqual(Array.from(menu.state.selectedValues), ['b'])
  assert.equal(b.state.leadingIcon, 'done')
  assert.equal(a.state.selected, false)
  assert.deepEqual(menu.events.slice(1), [
    ['update-modelvalue', ['b']],
    ['selection-change', { value: 'b', selected: true, values: ['b'] }],
    ['action', 'b'],
  ])
  menu.set('defaultValue', ['a'])
  assert.deepEqual(Array.from(menu.state.selectedValues), ['b'], 'default values are initial-only')
  menu.set('modelValue', ['a'])
  b.state.onTap({})
  assert.deepEqual(Array.from(menu.state.selectedValues), ['a'], 'controlled selection waits for the parent')
  menu.set('disabledValues', ['b'])
  const before = menu.events.length
  b.state.onTap({})
  assert.equal(b.state.disabled, true)
  assert.equal(menu.events.length, before)
  menu.set('disabled', true)
  assert.equal(a.state.disabled, true)
  a.state.onTap({})
  assert.equal(menu.events.length, before)
  b.detach()
  assert.equal(a.state.last, true, 'remaining items update their corners after removal')
  a.detach()
  section.detach()
  assert.equal(menu.state.sections.length, 0)
  menu.detach()
}

{
  const menu = mount('Menu', { selectionMode: 'multiple' })
  const a = mount('MenuItem', { value: 1 }, menu)
  const b = mount('MenuItem', { value: '1', disabled: true }, menu)
  a.state.onTap({})
  assert.equal(a.state.selected, true)
  assert.equal(b.state.selected, false, 'numeric and string values remain distinct')
  b.state.onTap({})
  assert.equal(b.events.length, 0)
  b.set('disabled', false)
  b.state.onTap({})
  assert.deepEqual(Array.from(menu.state.selectedValues), [1, '1'])
  a.state.onTap({})
  assert.deepEqual(Array.from(menu.state.selectedValues), ['1'])
  menu.set('selectionMode', 'none')
  assert.equal(b.state.role, 'menuitem')
  assert.equal(b.state.selected, false)
  const before = menu.events.length
  b.state.onTap({})
  assert.deepEqual(menu.events.slice(before), [['action', '1']])
  menu.detach()
  a.detach()
  b.detach()
}

{
  const trigger = mount('MenuTrigger')
  const menu = mount('Menu', {}, trigger)
  const item = mount('MenuItem', { value: 'edit' }, menu)
  trigger.state.onTriggerTap()
  assert.equal(trigger.state.visible, true)
  assert.deepEqual(trigger.events.slice(0, 2), [['update-modelvalue', true], ['open-change', true]])
  trigger.state.onAfterEnter()
  await trigger.measure()
  assert.equal(trigger.state.positioned, true)
  assert.equal(trigger.state.layout.x, 20)
  assert.equal(trigger.state.layout.y, 120)
  assert.equal(trigger.state.scrollHeight, 150)
  assert.equal(trigger.events.filter(([name]) => name === 'opened').length, 1)
  trigger.resize()
  await trigger.measure()
  assert.equal(trigger.events.filter(([name]) => name === 'opened').length, 1)
  assert.equal(item.state.rippleActive, false, 'opening does not start the item ripple')
  item.state.onTap({})
  assert.equal(item.state.rippleActive, true)
  assert.equal(trigger.state.visible, true, 'selection waits for the item ripple')
  runTimers(180)
  assert.equal(trigger.state.visible, false, 'actions close their injected trigger')
  assert.equal(item.state.rippleActive, false, 'closing clears the item ripple')
  assert.deepEqual(trigger.events.slice(-3), [['update-modelvalue', false], ['open-change', false], ['dismiss', 'select']])
  trigger.state.onBeforeLeave()
  trigger.state.onAfterLeave()
  trigger.state.onAfterLeave()
  assert.equal(trigger.events.filter(([name]) => name === 'closed').length, 1)
  trigger.state.onTriggerTap()
  trigger.state.onBeforeLeave()
  assert.equal(trigger.events.at(-1)[1], 'back')
  trigger.state.onAfterLeave()
  trigger.detach()
  item.detach()
  menu.detach()
}

{
  const trigger = mount('MenuTrigger', { defaultOpen: true, direction: 'rtl' })
  const menu = mount('Menu', { selectionMode: 'multiple', variant: 'vibrant' }, trigger)
  const item = mount('MenuItem', { value: 'photos' }, menu)
  assert.equal(item.state.rtl, true)
  assert.equal(trigger.state.menuVariant, 'vibrant')
  trigger.state.onAfterEnter()
  await trigger.measure()
  item.state.onTap({})
  assert.equal(trigger.state.visible, true, 'multiple selection stays open')
  item.set('closeOnSelect', true)
  item.state.onTap({})
  runTimers(180)
  assert.equal(trigger.state.visible, false)
  trigger.set('modelValue', true)
  assert.equal(trigger.state.visible, true)
  trigger.set('disabled', true)
  assert.equal(trigger.events.at(-1)[1], 'disabled')
  trigger.state.onTriggerTap()
  assert.equal(trigger.state.visible, false)
  trigger.set('disabled', false)
  trigger.state.onTriggerTap()
  trigger.hide()
  assert.deepEqual(trigger.events.slice(-2), [['dismiss', 'hide'], ['closed', null]])
  assert.equal(trigger.state.mounted, false, 'page hide releases the native container without waiting for afterleave')
  trigger.state.onTriggerTap()
  assert.equal(trigger.state.visible, false)
  trigger.show()
  trigger.state.onTriggerTap()
  trigger.state.close('outside')
  assert.equal(trigger.events.at(-1)[1], 'outside')
  trigger.detach()
  item.detach()
  menu.detach()
}

// Reproduce the demo page: all six triggers exist, but only the opened one may
// mount a page-container. Drive the handlers selected by real WXML datasets.
{
  const triggers = [
    {},
    { width: 208 },
    {},
    {},
    { position: 'above' },
    { direction: 'rtl', position: 'start', width: 200 },
  ].map(props => mount('MenuTrigger', props))
  const containerCount = () => triggers.filter(trigger => trigger.state.mounted).length
  assert.equal(containerCount(), 0, 'closed triggers do not occupy a native host')
  for (const [index, trigger] of triggers.entries()) {
    dispatchNative(trigger, 'MenuTrigger', 'tap')
    assert.equal(trigger.state.visible, true, `trigger ${index + 1} opens through its compiled handler`)
    assert.equal(containerCount(), 1)
    const selectionMode = index === 2 ? 'single' : index === 3 ? 'multiple' : 'none'
    const menu = mount('Menu', {
      variant: index === 1 ? 'vibrant' : index === 4 ? 'baseline' : 'standard',
      selectionMode,
      ...(index === 2 ? { modelValue: ['recent'] } : index === 3 ? { modelValue: ['photos'] } : {}),
    }, trigger)
    const value = index === 2 ? 'name' : index === 3 ? 'videos' : `action-${index}`
    const item = mount('MenuItem', { value }, menu)
    const disabledItem = mount('MenuItem', { value: 'disabled', disabled: true }, menu)
    dispatchNative(trigger, 'MenuTrigger', 'afterenter')
    await trigger.measure()
    assert.equal(trigger.state.positioned, true)
    assert.equal(item.state.rtl, index === 5)
    dispatchNative(disabledItem, 'MenuItem', 'tap')
    assert.equal(menu.events.length, 0, 'disabled taps do not select, activate or close')
    assert.equal(disabledItem.events.length, 0)
    dispatchNative(item, 'MenuItem', 'tap')
    assert.ok(menu.events.some(([name, detail]) => name === 'action' && detail === value))
    assert.ok(item.events.some(([name, detail]) => name === 'action' && detail === value))
    if (selectionMode !== 'none') {
      const values = selectionMode === 'single' ? ['name'] : ['photos', 'videos']
      assert.deepEqual(menu.events.find(([name]) => name === 'update-modelvalue'), ['update-modelvalue', values])
      menu.set('modelValue', values)
      assert.deepEqual(Array.from(menu.state.selectedValues), values)
    }
    if (selectionMode === 'multiple') {
      assert.equal(trigger.state.visible, true, 'filter selection keeps its menu open')
      dispatchNative(trigger, 'MenuTrigger', 'tap', 1)
    }
    else {
      runTimers(180)
    }
    assert.equal(trigger.state.visible, false)
    dispatchNative(trigger, 'MenuTrigger', 'afterleave')
    assert.equal(containerCount(), 0, 'closing releases the host before another trigger opens')
    disabledItem.detach()
    item.detach()
    menu.detach()
  }
  const first = triggers[0]
  dispatchNative(first, 'MenuTrigger', 'tap')
  assert.equal(containerCount(), 1, 'an earlier trigger can open again after later triggers')
  first.set('modelValue', true)
  const before = first.events.length
  first.set('modelValue', false)
  assert.equal(first.state.visible, false)
  assert.equal(first.events.length, before, 'external close does not emit action or dismissal')
  dispatchNative(first, 'MenuTrigger', 'afterleave')
  assert.equal(containerCount(), 0)
  for (const trigger of triggers) {
    trigger.detach()
  }
}

{
  const trigger = mount('MenuTrigger')
  trigger.state.onTriggerTap()
  trigger.state.onAfterEnter()
  await flush()
  const old = trigger.pending.splice(0)
  trigger.state.close('outside')
  trigger.state.onTriggerTap()
  trigger.state.onAfterEnter()
  await trigger.measure({
    '.md3e-menu-trigger__anchor': { left: 300, top: 600, width: 50, height: 40 },
    '.md3e-menu-trigger__content': { width: 240, height: 1500 },
  })
  assert.equal(trigger.state.scrollHeight, 571, 'long lists receive an explicit bounded native scroll height')
  const latest = copy(trigger.state.layout)
  for (const { selector, callback } of old) {
    callback([defaults[selector]])
  }
  await flush()
  assert.deepEqual(copy(trigger.state.layout), latest, 'late queries from a previous opening cannot reposition a new menu')
  assert.ok(latest.x >= 8 && latest.x + 240 <= 367)
  assert.ok(latest.y >= 48 && latest.y + 571 <= 619)
  trigger.resize()
  await flush()
  trigger.detach()
  await trigger.measure()
  assert.equal(trigger.state.visible, true)
  assert.deepEqual(copy(trigger.state.layout), latest, 'detached query results are ignored')
}

{
  const trigger = mount('MenuTrigger', { defaultOpen: true })
  trigger.state.onAfterEnter()
  await trigger.measure({ '.md3e-menu-trigger__content': null })
  assert.equal(trigger.state.positioned, false, 'missing native bounds never reveal the panel')
  // Explicit failure also remains hidden, and afterenter can retry the query.
  trigger.state.close('outside')
  trigger.failQueries()
  trigger.state.onTriggerTap()
  trigger.state.onAfterEnter()
  await flush()
  assert.equal(trigger.state.positioned, false)
  trigger.detach()
}

// Verify placement math with real source and no mini-program host dependencies.
const source = readFileSync('src/md3e/menu/position.ts', 'utf8')
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const positionModule = { exports: {} }
compileFunction(compiled, ['exports'])(positionModule.exports)
const { menuPosition } = positionModule.exports
{
  const viewport = { width: 375, height: 667 }
  const size = { width: 200, height: 150 }
  assert.equal(menuPosition({ left: 20, top: 570, width: 80, height: 40 }, size, viewport).y, 420)
  assert.equal(menuPosition({ left: 20, top: 50, width: 80, height: 40 }, size, viewport, 'above').y, 90)
  assert.equal(menuPosition({ left: 200, top: 100, width: 80, height: 40 }, size, viewport, 'below', 'rtl').x, 80)
  assert.equal(menuPosition({ left: 200, top: 100, width: 80, height: 40 }, size, viewport, 'below', 'rtl', { x: 5, y: 3 }).x, 75)
  for (const width of [100, 200, 280]) {
    for (const height of [100, 300, 1500]) {
      for (const left of [0, 150, 350]) {
        for (const top of [0, 300, 630]) {
          for (const placement of ['below', 'above', 'start', 'end', 'left', 'right']) {
            for (const direction of ['ltr', 'rtl']) {
              const result = menuPosition({ left, top, width: 25, height: 30 }, { width, height }, viewport, placement, direction)
              assert.ok(result.x >= 8 && result.x + result.width <= 367)
              assert.ok(result.y >= 48 && result.y + result.height <= 619)
              assert.ok(result.originX >= 0 && result.originX <= 1)
              assert.ok(result.originY >= 0 && result.originY <= 1)
            }
          }
        }
      }
    }
  }
}

function checkComponents(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name)
    if (entry.isDirectory()) {
      checkComponents(path)
    }
    else if (entry.name.endsWith('.json')) {
      const json = JSON.parse(readFileSync(path, 'utf8'))
      for (const component of Object.values(json.usingComponents ?? {})) {
        if (component.startsWith('plugin://')) {
          continue
        }
        const base = component.startsWith('/') ? resolve(output, `.${component}`) : resolve(dirname(path), component)
        assert.ok(existsSync(`${base}.js`) && existsSync(`${base}.json`) && existsSync(`${base}.wxml`), `${path} resolves ${component}`)
      }
    }
  }
}
checkComponents(output)
console.log('PASS Menu: conditional native container, six triggers via compiled event dispatch, slot context, selection, disabled items, lifecycle, stale measurements, placement matrix and generated component references')
