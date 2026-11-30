import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { argv } from 'node:process'
import { compileFunction, createContext } from 'node:vm'

// Exercise compiled native event dispatch, including loop scopes and wrapper
// forwarding. Native layout, accessibility output and paint require IDE checks.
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
const paths = {
  Base: 'md3e/navigation/NavigationBarBase',
  Short: 'md3e/short-navigation-bar/ShortNavigationBar',
  Legacy: 'md3e/navigation-bar/NavigationBar',
  Demo: 'pages/navigation-bar/index',
}
const definitions = {}
const templates = {}
for (const [name, path] of Object.entries(paths)) {
  load(resolve(output, `${path}.js`))
  definitions[name] = native
  templates[name] = readFileSync(resolve(output, `${path}.wxml`), 'utf8')
}
const copy = value => value == null ? value : JSON.parse(JSON.stringify(value))
const camel = value => value.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
function dispatch(wrapper, name, type, detail = {}, scope = {}, index = 0) {
  const handlers = [...templates[name].matchAll(new RegExp(`data-wi-${type}="([^"]+)"`, 'g'))]
  assert.ok(handlers[index], `${name} binds the actual emitted event ${type}`)
  const dataset = { [camel(`wi-${type}`)]: handlers[index][1], ...scope }
  if (templates[name].includes(`data-wd-${type}="1"`)) {
    dataset[camel(`wd-${type}`)] = '1'
  }
  wrapper.instance.__weapp_vite_inline({ type, currentTarget: { dataset }, target: { dataset }, detail })
}
async function flush() {
  for (let i = 0; i < 8; i++) {
    await Promise.resolve()
  }
}
function mount(name, overrides = {}, onEvent) {
  const definition = definitions[name]
  const properties = Object.fromEntries(Object.entries(definition.properties ?? {}).map(([key, prop]) => [key, copy(prop.value ?? null)]))
  Object.assign(properties, overrides)
  const events = []
  const instance = {
    ...definition.methods,
    properties,
    data: { ...definition.data, ...properties },
    setData(patch, callback) {
      for (const [path, value] of Object.entries(patch)) {
        const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.')
        let target = this.data
        for (const key of keys.slice(0, -1)) {
          target = target[key] ??= {}
        }
        target[keys.at(-1)] = copy(value)
      }
      callback?.()
    },
    selectOwnerComponent() {},
    triggerEvent(type, detail) {
      if (!type.startsWith('__wevu_')) {
        events.push([type, copy(detail)])
        onEvent?.(type, detail)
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
    set(key, value) {
      properties[key] = value
      instance.data[key] = value
      definition.observers[key].call(instance, value)
    },
    touch(type, index = 0, snapshot = state.destinations?.[index]) {
      dispatch(this, name, type, {}, { wvI0: index, wvS0: copy(snapshot) })
    },
    hide() { definition.pageLifetimes.hide.call(instance) },
    detach() { definition.lifetimes.detached.call(instance) },
  }
}
const items = [
  { key: 'home', icon: 'home', selectedIcon: 'favorite', label: '首页' },
  { key: 'mail', icon: 'mail', label: '邮件', badge: 12 },
  { key: 'locked', icon: 'lock', label: '未开放', disabled: true },
]
const selected = bar => copy(bar.state.destinations.filter(item => item.selected).map(item => item.key))

assert.match(templates.Base, /aria-role="navigation"/)
assert.match(templates.Base, /aria-label="\{\{item.accessibleLabel\}\}"/)
assert.match(templates.Base, /aria-current="\{\{item.selected \? 'page' : undefined\}\}"/)
assert.match(templates.Base, /disabled="\{\{item.disabled\}\}"/)
assert.match(templates.Base, /catchtap="__weapp_vite_inline"/)
assert.match(templates.Base, /data-wv-i0=/, 'loop indices reach the native event bridge')
assert.match(templates.Base, /wx:if="\{\{!item.labelHidden\}\}"/)
assert.match(templates.Legacy, /variant="legacy"/)

{
  const bar = mount('Base', { items })
  assert.deepEqual(selected(bar), [], 'there is no implicit first selection')
  bar.touch('tap', 1)
  assert.deepEqual(selected(bar), ['mail'])
  assert.deepEqual(bar.events, [['update-modelvalue', 'mail'], ['selection-change', 'mail'], ['action', 'mail']])
  bar.touch('tap', 1)
  assert.deepEqual(bar.events.at(-1), ['action', 'mail'])
  assert.equal(bar.events.length, 4, 'reselection emits action without another change')
  assert.equal(timers.size, 1, 'repeated taps replace the release timer')
  for (const [id, timer] of timers) {
    assert.equal(timer.delay, 105)
    timers.delete(id)
    timer.callback()
  }
  assert.equal(bar.state.pressedKey, null)
  bar.touch('tap', 0)
  assert.deepEqual(selected(bar), ['home'], 'only one destination is selected')
  assert.equal(bar.state.destinations[0].resolvedIcon, 'favorite')
  bar.set('defaultValue', 'mail')
  assert.deepEqual(selected(bar), ['home'], 'default values are initial-only')
  const independent = mount('Base', { items, defaultValue: 'mail' })
  assert.deepEqual(selected(independent), ['mail'])
  assert.equal(independent.events.length, 0)
  independent.detach()
  bar.detach()
}

{
  const bar = mount('Base', { items, modelValue: 'home', defaultValue: 'mail' })
  bar.touch('tap', 1)
  assert.deepEqual(selected(bar), ['home'], 'controlled display waits for parent feedback')
  assert.deepEqual(bar.events, [['update-modelvalue', 'mail'], ['selection-change', 'mail'], ['action', 'mail']])
  bar.set('modelValue', 'mail')
  assert.deepEqual(selected(bar), ['mail'])
  assert.equal(bar.state.destinations[0].resolvedIcon, 'home')
  bar.set('modelValue', '')
  assert.deepEqual(selected(bar), [], 'unmatched controlled values clear selection')
  assert.equal(bar.events.length, 3, 'external updates do not emit selection events')
  bar.detach()
  const numeric = mount('Base', { items: [{ key: 0, icon: 'home', label: '数字' }, { key: '0', icon: 'mail', label: '字符串' }], defaultValue: 0 })
  assert.deepEqual(selected(numeric), [0])
  numeric.touch('tap', 1)
  assert.deepEqual(selected(numeric), ['0'], 'numeric and string keys stay distinct through native dispatch')
  numeric.detach()
}

{
  const bar = mount('Base', { items, defaultValue: 'home' })
  bar.touch('touchstart', 2)
  bar.touch('tap', 2)
  assert.equal(bar.events.length, 0, 'disabled items emit no events')
  assert.equal(timers.size, 0)
  bar.touch('touchstart', 1)
  assert.equal(bar.state.pressedKey, 'mail')
  bar.touch('touchcancel', 1)
  assert.equal(bar.state.pressedKey, null)
  bar.touch('touchend', 1)
  assert.equal(timers.size, 1)
  bar.set('disabled', true)
  assert.equal(bar.state.pressedKey, null)
  assert.equal(timers.size, 0, 'disabling clears pending press feedback')
  bar.touch('tap', 1)
  assert.equal(bar.events.length, 0)
  assert.deepEqual(selected(bar), ['home'], 'disabling retains selection')
  await flush()
  assert.equal(bar.instance.data.destinations[1].disabled, true, 'disabled reaches native item data')
  bar.set('disabled', false)
  bar.touch('tap', 1)
  bar.set('items', items.map(item => ({ ...item, disabled: item.key === 'mail' || item.disabled })))
  assert.equal(timers.size, 0, 'disabling a pressed item clears its timer')
  bar.set('items', items)
  bar.touch('tap', 1)
  const snapshot = copy(bar.state.destinations[1])
  bar.set('items', [items[0]])
  assert.equal(bar.state.pressedKey, null)
  assert.equal(timers.size, 0, 'removing a pressed item clears its timer')
  const before = bar.events.length
  bar.touch('tap', 1, snapshot)
  assert.equal(bar.events.length, before, 'stale removed keys are rejected')
  bar.set('items', [items[1], items[0]])
  bar.touch('tap', 1, snapshot)
  assert.deepEqual(selected(bar), ['home'], 'loop dispatch resolves the current item after reordering')
  bar.hide()
  assert.equal(bar.state.pressedKey, null)
  assert.equal(timers.size, 0, 'page hide clears timers')
  bar.touch('tap', 0)
  bar.detach()
  assert.equal(timers.size, 0, 'detaching clears timers')
}

{
  const cases = [
    [undefined, null],
    [null, null],
    [false, null],
    [-1, null],
    [Number.NaN, null],
    [Infinity, null],
    [true, ''],
    ['', ''],
    ['  ', ''],
    [0, '0'],
    ['0012', '12'],
    [12.9, '12'],
    [999, '999'],
    [1000, '999+'],
    ['1000', '999+'],
    [' 新 ', '新'],
  ]
  const badgeItems = cases.map(([badge], key) => ({ key, icon: 'mail', label: '邮件', badge, labelHidden: true }))
  const bar = mount('Base', { items: badgeItems })
  for (const [index, [, text]] of cases.entries()) {
    const destination = bar.state.destinations[index]
    assert.equal(destination.badge?.text ?? null, text)
    assert.equal(destination.accessibleLabel, text === null ? '邮件' : `邮件 ${text || '新通知'}`)
  }
  bar.set('items', [
    { key: 'a', icon: 'mail', label: '邮件', badge: 12, badgeLabel: '12 条未读消息', labelHidden: true },
    { key: 'b', icon: 'home', label: '首页', badge: true, badgeLabel: '', ariaLabel: '回到首页' },
  ])
  assert.equal(bar.state.destinations[0].accessibleLabel, '邮件 12 条未读消息')
  assert.equal(bar.state.destinations[1].accessibleLabel, '回到首页')
  bar.touch('tap')
  assert.equal(bar.state.destinations[0].badge.text, '12', 'selection preserves badges')
  bar.detach()
}

{
  const bar = mount('Base', { items, layout: 'horizontal' })
  for (let count = 1; count <= 7; count++) {
    bar.set('items', Array.from({ length: count }, (_, key) => ({ key, icon: 'home', label: '首页' })))
    assert.equal(bar.state.centered, count <= 6)
    assert.deepEqual(copy(bar.state.style), count <= 6
      ? {
          '--md3e-navigation-item-min-width': `${[40, 25, 20, 17.5, 16, 15][count - 1]}%`,
          '--md3e-navigation-item-max-width': `${100 / count}%`,
        }
      : {})
  }
  bar.set('items', [])
  assert.equal(bar.state.centered, false)
  bar.set('items', items)
  bar.set('variant', 'legacy')
  assert.equal(bar.state.horizontal, false, 'legacy always uses vertical items')
  assert.deepEqual(copy(bar.state.style), {})
  bar.set('variant', 'short')
  bar.set('layout', 'vertical')
  assert.equal(bar.state.horizontal, false)
  assert.equal(bar.instance.properties.safeArea, true)
  bar.detach()
}

for (const name of ['Short', 'Legacy']) {
  const wrapper = mount(name, { items, modelValue: 'home', safeArea: false })
  const bar = mount('Base', { ...wrapper.instance.properties, variant: name === 'Legacy' ? 'legacy' : 'short' }, (type, detail) => dispatch(wrapper, name, type, detail))
  bar.touch('tap', 1)
  assert.deepEqual(wrapper.events, [['update-modelvalue', 'mail'], ['selection-change', 'mail'], ['action', 'mail']], `${name} forwards scalar event detail from actual native names`)
  bar.set('modelValue', 'mail')
  bar.touch('tap', 1)
  assert.equal(wrapper.events.length, 4)
  assert.deepEqual(wrapper.events.at(-1), ['action', 'mail'])
  bar.detach()
  wrapper.detach()
}

{
  const page = mount('Demo')
  const wrapper = mount('Short', { items: page.state.items, modelValue: page.state.selected }, (type, detail) => dispatch(page, 'Demo', type, detail))
  const bar = mount('Base', { ...wrapper.instance.properties }, (type, detail) => dispatch(wrapper, 'Short', type, detail))
  bar.touch('tap', 1)
  assert.equal(page.state.selected, 'explore', 'a real item tap updates the demo v-model through both components')
  assert.equal(page.state.current.label, '发现')
  assert.equal(page.state.changes, 1)
  assert.equal(page.state.actions, 1)
  assert.equal(page.state.lastAction, '发现')
  bar.set('modelValue', page.state.selected)
  bar.touch('tap', 1)
  assert.equal(page.state.changes, 1)
  assert.equal(page.state.actions, 2)
  bar.detach()
  wrapper.detach()
  page.detach()
}

await flush()
assert.equal(timers.size, 0, 'all timers are released')
assert.deepEqual(diagnostics, [], 'normal usage emits no runtime diagnostics')
assert.ok(JSON.parse(readFileSync(resolve(output, 'app.json'), 'utf8')).pages.includes('pages/navigation-bar/index'))
for (const path of Object.values(paths)) {
  const file = resolve(output, `${path}.json`)
  for (const component of Object.values(JSON.parse(readFileSync(file, 'utf8')).usingComponents)) {
    const base = component.startsWith('/') ? resolve(output, `.${component}`) : resolve(dirname(file), component)
    for (const extension of ['js', 'json', 'wxml']) {
      assert.ok(existsSync(`${base}.${extension}`), `native component exists: ${component}.${extension}`)
    }
  }
}
console.log('PASS ShortNavigationBar / NavigationBar: compiled loop events, controlled/default selection, disabled guards, press lifecycle, badges, layout, wrapper forwarding, demo v-model and component references')
