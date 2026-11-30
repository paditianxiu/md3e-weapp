<script setup lang="ts">
import type { ProgressShape, ProgressThickness } from '../progress/types'
import { computed } from 'wevu'
import { circularProgressLayers } from '../progress/circular'
import { positiveProgressNumber } from '../progress/progress'
import { useProgressAnimation } from '../progress/use-progress-animation'

defineOptions({ name: 'Md3eCircularProgress', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  value?: number | null
  shape?: ProgressShape
  thickness?: ProgressThickness
  size?: number
  amplitude?: number | null
  waveSpeed?: number | null
  reducedMotion?: boolean
  ariaLabel?: string
}>(), {
  value: null,
  shape: 'flat',
  thickness: 'default',
  amplitude: null,
  waveSpeed: null,
  ariaLabel: '加载中',
})

defineComponentJson({ component: true })

const { determinate, percentage, displayed, elapsed, phase, amplitudeIndex } = useProgressAnimation(props, true)
const geometry = computed(() => circularProgressLayers(determinate.value ? displayed.value : null, elapsed.value, props.shape, props.thickness === 'thick', amplitudeIndex.value, phase.value))
const style = computed(() => {
  const size = positiveProgressNumber(props.size, geometry.value.size)
  return {
    '--md3e-circular-progress-size': `${size}px`,
    '--md3e-progress-stroke': `${geometry.value.stroke * size / geometry.value.size}px`,
  }
})
</script>

<template>
  <view
    class="md3e-circular-progress"
    :style="style"
    aria-role="progressbar"
    :aria-label="ariaLabel"
    :aria-valuemin="determinate ? 0 : undefined"
    :aria-valuemax="determinate ? 100 : undefined"
    :aria-valuenow="determinate ? percentage : undefined"
  >
    <view class="md3e-circular-progress__drawing" :style="geometry.rotation" aria-hidden="true">
      <view v-for="layer in geometry.layers" :key="layer.kind" class="md3e-circular-progress__layer" :class="{ 'md3e-circular-progress__layer--track': layer.kind === 'track' }">
        <block v-if="layer.full">
          <text v-if="layer.glyph" class="md3e-progress-glyph md3e-circular-progress__ink" :style="layer.ink">{{ layer.glyph }}</text>
          <view v-else class="md3e-circular-progress__ring" />
        </block>
        <block v-else>
          <view v-for="(sector, index) in layer.sectors" :key="index" class="md3e-circular-progress__sector" :style="sector.sector">
            <view class="md3e-circular-progress__half">
              <view class="md3e-circular-progress__cut" :style="sector.cut">
                <view class="md3e-circular-progress__half">
                  <text v-if="layer.glyph" class="md3e-progress-glyph md3e-circular-progress__ink md3e-circular-progress__ink--clipped" :style="sector.ink">{{ layer.glyph }}</text>
                  <view v-else class="md3e-circular-progress__ring md3e-circular-progress__ink--clipped" :style="sector.ink" />
                </view>
              </view>
            </view>
          </view>
          <view v-for="(cap, index) in layer.caps" :key="index" class="md3e-circular-progress__cap" :style="cap" />
        </block>
      </view>
    </view>
  </view>
</template>

<style src="../progress/progress.css"></style>
