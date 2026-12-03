import type { ProgressAnimationOptions } from './types'
import { computed, onAttached, onDetached, onHide, onShow, ref, watch } from 'wevu'
import { progressEasing, unitProgress } from './progress'

// Uses the already-supported AppService clock/timers, never RAF or DOM APIs.
export function useProgressAnimation(props: ProgressAnimationOptions, circular: boolean) {
  const determinate = computed(() => typeof props.value === 'number')
  const target = computed(() => unitProgress(props.value ?? 0))
  const percentage = computed(() => Math.round(target.value * 100))
  const displayed = ref(target.value)
  const elapsed = ref(0)
  const phase = ref(0)
  const amplitudeFor = (value: number) => typeof props.amplitude === 'number'
    ? unitProgress(props.amplitude)
    : !determinate.value || (value > 0.1 && value < 0.95) ? 1 : 0
  const amplitude = ref(amplitudeFor(displayed.value))
  const amplitudeIndex = computed(() => Math.round(amplitude.value * 20))
  let attached = false
  let visible = true
  let lastTime = 0
  let clock = 0
  let velocity = 0
  let previousTarget = target.value
  let previousMode = determinate.value
  let tweenStart = 0
  let tweenFrom = amplitude.value
  let tweenTo = amplitude.value
  let tweening = false
  let timer: ReturnType<typeof setTimeout> | undefined
  const omega = Math.sqrt(50)

  function speed() {
    const wavelength = circular ? 15 : determinate.value ? 40 : 20
    const supplied = props.waveSpeed
    const pixels = supplied == null ? wavelength : supplied > 0 && supplied < Infinity ? supplied : 0
    return Math.min(20, pixels / (wavelength * (circular ? 9 : 1)))
  }

  function sample(milliseconds: number) {
    clock += milliseconds
    if (!determinate.value) {
      elapsed.value += milliseconds
    }
    if (determinate.value) {
      const time = milliseconds / 1000
      const offset = displayed.value - previousTarget
      const coefficient = velocity + omega * offset
      const decay = Math.exp(-omega * time)
      displayed.value = unitProgress(previousTarget + (offset + coefficient * time) * decay)
      velocity = (velocity - omega * coefficient * time) * decay
      if (Math.abs(displayed.value - previousTarget) < 0.001 && Math.abs(velocity) < 0.001 * omega) {
        displayed.value = previousTarget
        velocity = 0
      }
    }
    const nextAmplitude = amplitudeFor(displayed.value)
    if (tweening) {
      const fraction = unitProgress((clock - tweenStart) / 500)
      const eased = tweenTo > tweenFrom
        ? progressEasing(fraction, 0.2, 0, 0, 1)
        : progressEasing(fraction, 0.3, 0, 0.8, 0.15)
      amplitude.value = tweenFrom + (tweenTo - tweenFrom) * eased
      tweening = fraction < 1
    }
    if (!tweening && nextAmplitude !== tweenTo) {
      tweenFrom = amplitude.value
      tweenTo = nextAmplitude
      tweenStart = clock
      tweening = true
    }
    if (props.shape === 'wavy' && amplitude.value > 0) {
      phase.value = (phase.value + milliseconds / 1000 * speed()) % 1
    }
  }

  function stop() {
    if (timer !== undefined) {
      clearTimeout(timer)
      timer = undefined
    }
  }

  function needsFrame() {
    return !determinate.value || velocity !== 0 || displayed.value !== previousTarget
      || (props.shape === 'wavy' && (tweening || amplitude.value !== amplitudeFor(displayed.value) || (amplitude.value > 0 && speed() > 0)))
  }

  function tick() {
    timer = undefined
    if (!attached || !visible || props.reducedMotion) {
      return
    }
    const now = Date.now()
    sample(Math.max(0, now - lastTime))
    lastTime = now
    if (needsFrame()) {
      timer = setTimeout(tick, 33)
    }
  }

  function start() {
    if (!attached || !visible || props.reducedMotion || timer !== undefined || !needsFrame()) {
      return
    }
    lastTime = Date.now()
    timer = setTimeout(tick, 33)
  }

  watch([determinate, target, () => props.shape, () => props.amplitude, () => props.waveSpeed, () => props.reducedMotion], () => {
    if (timer !== undefined) {
      sample(Math.max(0, Date.now() - lastTime))
      stop()
    }
    if (previousMode !== determinate.value) {
      elapsed.value = 0
      displayed.value = target.value
      velocity = 0
      phase.value = 0
      tweening = false
      amplitude.value = amplitudeFor(displayed.value)
      tweenTo = amplitude.value
    }
    previousMode = determinate.value
    previousTarget = target.value
    if (props.reducedMotion) {
      displayed.value = target.value
      velocity = 0
      elapsed.value = 0
      phase.value = 0
      tweening = false
      amplitude.value = amplitudeFor(displayed.value)
      tweenTo = amplitude.value
    }
    start()
  }, { flush: 'sync' })
  onAttached(() => {
    attached = true
    start()
  })
  onHide(() => {
    visible = false
    stop()
  })
  onShow(() => {
    visible = true
    start()
  })
  onDetached(() => {
    attached = false
    stop()
  })
  return { determinate, percentage, displayed, elapsed, phase, amplitudeIndex }
}
