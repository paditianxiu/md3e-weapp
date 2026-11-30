import type { NavigationBadgeValue } from './types'

export function navigationBadge(value: NavigationBadgeValue | undefined, label?: string) {
  if (value == null || value === false) {
    return null
  }
  if (typeof value === 'number' && !(value >= 0 && value < Infinity)) {
    return null
  }
  let text = value === true ? '' : String(value).trim()
  if (typeof value === 'number' || /^\d+$/.test(text)) {
    const count = Math.floor(Number(text))
    text = count > 999 ? '999+' : String(count)
  }
  return { text, label: label ?? (text || '新通知') }
}

export function navigationCenteredStyle(count: number) {
  if (count < 1 || count > 6) {
    return {}
  }
  return {
    '--md3e-navigation-item-min-width': `${[40, 25, 20, 17.5, 16, 15][count - 1]}%`,
    '--md3e-navigation-item-max-width': `${100 / count}%`,
  }
}
