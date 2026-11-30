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
  Base: 'pages/components/navigation/NavigationBarBase',
  Short: 'pages/components/short-navigation-bar/ShortNavigationBar',
  Legacy: 'pages/components/navigation-bar/NavigationBar',
  WideRail: 'pages/components/wide-navigation-rail/WideNavigationRail',
  LegacyRail: 'pages/components/navigation-rail/NavigationRail',
  ModalRail: 'pages/components/modal-wide-navigation-rail/ModalWideNavigationRail',
  Demo: 'pages/navigation-bar/index',
  RailDemo: 'pages/navigation-rail/index',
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

for (const [name, variant] of Object.entries({ Short: 'short', Legacy: 'legacy', WideRail: 'wide-rail', LegacyRail: 'rail' })) {
  const wrapper = mount(name, { items, modelValue: 'home', safeArea: false })
  const bar = mount('Base', { ...wrapper.instance.properties, variant }, (type, detail) => dispatch(wrapper, name, type, detail))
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

{
  for (const name of ['WideRail', 'LegacyRail', 'ModalRail']) {
    assert.equal(definitions[name].options.multipleSlots, true)
    assert.match(templates[name], /<slot name="header"/, `${name} forwards the named header slot`)
    assert.match(templates[name], /header-visible=/, `${name} preserves the caller's header presence`)
  }
  assert.match(templates.WideRail, /variant="wide-rail"/)
  assert.match(templates.LegacyRail, /variant="rail"/)
  const rail = mount('Base', { items, variant: 'wide-rail', expanded: true, headerVisible: true, direction: 'rtl' })
  assert.equal(rail.state.rail, true)
  assert.equal(rail.state.rootClass, 'md3e-wide-navigation-rail')
  assert.equal(rail.state.horizontal, false)
  for (const [value, expected] of [[100, '220px'], [280, '280px'], [800, '360px'], [Number.NaN, '220px'], [Infinity, '220px']]) {
    rail.set('expandedWidth', value)
    assert.equal(rail.state.style['--md3e-rail-expanded-width'], expected)
  }
  rail.touch('tap', 1)
  assert.deepEqual(selected(rail), ['mail'])
  rail.set('expanded', false)
  assert.deepEqual(selected(rail), ['mail'], 'collapsing does not clear the destination')
  rail.touch('touchstart', 0)
  rail.touch('touchend', 0)
  rail.set('disabled', true)
  assert.equal(rail.state.pressedKey, null)
  assert.equal(timers.size, 0)
  rail.set('variant', 'rail')
  assert.equal(rail.state.rootClass, 'md3e-navigation-rail')
  rail.detach()
}

assert.match(templates.ModalRail, /<block wx:if="\{\{mounted\}\}">\s*<page-container/, 'collapsed instances do not occupy the native page-container host')
assert.match(templates.ModalRail, /<scroll-view[^>]*scroll-y/, 'long modal rails use a native scrolling area')
assert.match(templates.ModalRail, /aria-role="dialog"/)
assert.match(templates.ModalRail, /aria-modal="true"/)

{
  const modal = mount('ModalRail', { items, defaultValue: 'home', defaultExpanded: true })
  assert.equal(modal.state.visible, true)
  assert.equal(modal.state.mounted, true)
  modal.set('defaultExpanded', false)
  assert.equal(modal.state.visible, true, 'default expanded state is initial-only')
  dispatch(modal, 'ModalRail', 'afterenter')
  dispatch(modal, 'ModalRail', 'afterenter')
  assert.deepEqual(modal.events, [['opened', undefined]], 'native entry emits once')
  const base = mount('Base', { items, modelValue: modal.state.selectedKey, variant: 'wide-rail', expanded: true }, (type, detail) => {
    if (type !== 'selection-change') {
      dispatch(modal, 'ModalRail', type, detail, {}, 1)
    }
  })
  base.touch('tap', 1)
  assert.equal(modal.state.selectedKey, 'mail')
  assert.equal(modal.state.visible, true, 'selection keeps a modal open by default')
  assert.deepEqual(modal.events.slice(1), [['update-modelvalue', 'mail'], ['selection-change', 'mail'], ['action', 'mail']])
  base.set('modelValue', 'mail')
  base.touch('tap', 1)
  assert.deepEqual(modal.events.at(-1), ['action', 'mail'])
  modal.set('dismissOnScrim', false)
  dispatch(modal, 'ModalRail', 'tap')
  assert.equal(modal.state.visible, true)
  modal.set('dismissOnScrim', true)
  dispatch(modal, 'ModalRail', 'tap')
  assert.equal(modal.state.visible, false)
  assert.equal(modal.state.mounted, true, 'the native host remains through its leave animation')
  assert.deepEqual(modal.events.slice(-3), [['update-expanded', false], ['expanded-change', false], ['dismiss', 'scrim']])
  dispatch(modal, 'ModalRail', 'beforeleave')
  dispatch(modal, 'ModalRail', 'afterleave')
  dispatch(modal, 'ModalRail', 'afterleave')
  assert.equal(modal.state.mounted, false)
  assert.deepEqual(modal.events.at(-1), ['closed', undefined])
  assert.equal(modal.events.filter(([type]) => type === 'dismiss').length, 1, 'programmatic leave is not reported as system Back')
  assert.equal(modal.events.filter(([type]) => type === 'closed').length, 1)
  assert.equal(modal.state.selectedKey, 'mail', 'the collapsed rail preserves modal selection')
  base.detach()
  modal.detach()
}

{
  const modal = mount('ModalRail', { items, expanded: true, modelValue: 'home', closeOnSelect: true, hideOnCollapse: true, direction: 'rtl', expandedWidth: 500 })
  assert.equal(modal.state.widthStyle['--md3e-modal-rail-width'], '360px')
  dispatch(modal, 'ModalRail', 'update-modelvalue', 'mail', {}, 1)
  assert.equal(modal.state.selectedKey, 'home', 'controlled selection waits for parent feedback')
  modal.set('modelValue', 'mail')
  dispatch(modal, 'ModalRail', 'action', 'mail', {}, 1)
  assert.equal(modal.state.visible, true, 'controlled dismissal waits for parent feedback')
  assert.deepEqual(modal.events.slice(-3), [['update-expanded', false], ['expanded-change', false], ['dismiss', 'selection']])
  modal.set('expanded', false)
  assert.equal(modal.state.visible, false)
  modal.set('expanded', true)
  dispatch(modal, 'ModalRail', 'afterleave')
  assert.equal(modal.state.mounted, true, 'a stale leave cannot unmount a reopened modal')
  const before = modal.events.length
  dispatch(modal, 'ModalRail', 'update-modelvalue', 'locked')
  dispatch(modal, 'ModalRail', 'action', 'locked')
  dispatch(modal, 'ModalRail', 'action', 'missing')
  assert.equal(modal.events.length, before, 'invalid and disabled destination requests are rejected')
  dispatch(modal, 'ModalRail', 'beforeleave')
  assert.equal(modal.state.visible, false, 'system Back releases a controlled native host')
  assert.deepEqual(modal.events.at(-1), ['dismiss', 'back'])
  dispatch(modal, 'ModalRail', 'afterleave')
  assert.equal(modal.state.mounted, false)
  modal.detach()
}

{
  const modal = mount('ModalRail', { items, expanded: true })
  modal.set('disabled', true)
  assert.equal(modal.state.visible, false)
  assert.deepEqual(modal.events.at(-1), ['dismiss', 'disabled'])
  dispatch(modal, 'ModalRail', 'afterleave')
  modal.set('disabled', false)
  modal.set('expanded', false)
  modal.set('expanded', true)
  assert.equal(modal.state.visible, true)
  modal.hide()
  assert.equal(modal.state.visible, false)
  assert.equal(modal.state.mounted, false, 'page hide immediately releases the host')
  assert.deepEqual(modal.events.slice(-2), [['dismiss', 'hide'], ['closed', undefined]])
  modal.detach()
}

{
  const page = mount('RailDemo')
  dispatch(page, 'RailDemo', 'tap')
  assert.equal(page.state.expanded, true, 'the header menu button toggles the wide rail')
  dispatch(page, 'RailDemo', 'tap', {}, {}, 1)
  assert.equal(page.state.modalExpanded, true, 'the modal header requests expansion')
  const modal = mount('ModalRail', { items: page.state.items, modelValue: page.state.selected, expanded: true }, (type, detail) => {
    if (type === 'update-expanded' || type === 'dismiss') {
      dispatch(page, 'RailDemo', type, detail)
    }
  })
  dispatch(modal, 'ModalRail', 'beforeleave')
  assert.equal(page.state.modalExpanded, false, 'expanded model events forward their boolean detail')
  assert.equal(page.state.lastDismiss, 'back')
  const wrapper = mount('WideRail', { items: page.state.items, modelValue: page.state.selected }, (type, detail) => {
    // The first two model handlers belong to the expanded/disabled switches.
    dispatch(page, 'RailDemo', type, detail, {}, type === 'update-modelvalue' ? 2 : 0)
  })
  const base = mount('Base', { ...wrapper.instance.properties, variant: 'wide-rail' }, (type, detail) => dispatch(wrapper, 'WideRail', type, detail))
  base.touch('tap', 1)
  assert.equal(page.state.selected, 'mail')
  assert.equal(page.state.current, '收件箱')
  assert.equal(page.state.changes, 1)
  assert.equal(page.state.actions, 1)
  base.detach()
  wrapper.detach()
  modal.detach()
  page.detach()
}

await flush()
assert.equal(timers.size, 0, 'all timers are released')
assert.deepEqual(diagnostics, [], 'normal usage emits no runtime diagnostics')
const app = JSON.parse(readFileSync(resolve(output, 'app.json'), 'utf8'))
assert.ok(app.subPackages.some(pkg => pkg.root === 'pages' && pkg.pages.includes('navigation-bar/index')))
assert.ok(app.subPackages.some(pkg => pkg.root === 'pages' && pkg.pages.includes('navigation-rail/index')))
for (const path of Object.values(paths)) {
  const file = resolve(output, `${path}.json`)
  for (const component of Object.values(JSON.parse(readFileSync(file, 'utf8')).usingComponents)) {
    const base = component.startsWith('/') ? resolve(output, `.${component}`) : resolve(dirname(file), component)
    for (const extension of ['js', 'json', 'wxml']) {
      assert.ok(existsSync(`${base}.${extension}`), `native component exists: ${component}.${extension}`)
    }
  }
}
console.log('PASS Navigation bars and rails: native loop events, selection, disabled guards, press lifecycle, badges, rail layout, modal controlled/default state, dismissal, native host cleanup, wrapper/header bindings, demo models and component references')
