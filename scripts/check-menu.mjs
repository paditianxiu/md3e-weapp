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
const definitions = {}
for (const name of ['MenuTrigger', 'Menu', 'MenuSection', 'MenuItem']) {
  load(resolve(output, `md3e/menu/${name}.js`))
  definitions[name] = native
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
  item.state.onTap({})
  assert.equal(trigger.state.visible, false, 'actions close their injected trigger')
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
  item.state.onTap({})
  assert.equal(trigger.state.visible, true, 'multiple selection stays open')
  item.set('closeOnSelect', true)
  item.state.onTap({})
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
  assert.equal(trigger.events.at(-1)[1], 'hide')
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

const wxml = readFileSync(resolve(output, 'md3e/menu/MenuTrigger.wxml'), 'utf8')
assert.match(wxml, /capture-bind:tap=/, 'stopped button taps are received at capture phase')
assert.match(wxml, /scroll-view[^>]*style=/, 'native scroll height is bound in the emitted template')
assert.match(wxml, /name="trigger"/, 'custom trigger content remains a named native slot')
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
console.log('PASS Menu: native slot context, selection, disabled items, trigger lifecycle, stale measurements, placement matrix and generated component references')
