import type { ComputedRef } from 'wevu'
import { onDetached, ref, watch } from 'wevu'

export function useChipPress(enabled: ComputedRef<boolean>) {
  const pressed = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  function cancel() {
    if (timer !== undefined) {
      clearTimeout(timer)
      timer = undefined
    }
    pressed.value = false
  }

  function start() {
    if (!enabled.value) {
      return
    }
    cancel()
    pressed.value = true
  }

  function press() {
    if (!enabled.value) {
      return
    }
    start()
    timer = setTimeout(cancel, 105)
  }

  watch(enabled, (value) => {
    if (!value) {
      cancel()
    }
  })
  onDetached(cancel)

  return { pressed, press, start, cancel }
}
