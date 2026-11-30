<script setup lang="ts">
import { computed, onDetached, ref, watch } from 'wevu'

defineOptions({ name: 'Md3eCheckbox', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: boolean | null
  defaultChecked?: boolean
  indeterminate?: boolean | null
  defaultIndeterminate?: boolean
  disabled?: boolean
  readOnly?: boolean
  invalid?: boolean
  required?: boolean
  label?: string
  labelPosition?: 'start' | 'end'
  ariaLabel?: string
}>(), {
  modelValue: null,
  defaultChecked: false,
  indeterminate: null,
  defaultIndeterminate: false,
  labelPosition: 'end',
})

const emit = defineEmits<{
  'update:modelValue': [checked: boolean]
  'update:indeterminate': [indeterminate: boolean]
  'change': [checked: boolean]
}>()

defineComponentJson({ component: true })

const localChecked = ref(props.defaultChecked)
const localIndeterminate = ref(props.defaultIndeterminate)
const checked = computed(() => props.modelValue ?? localChecked.value)
const isIndeterminate = computed(() => props.indeterminate ?? localIndeterminate.value)
const selected = computed(() => checked.value || isIndeterminate.value)
const state = computed(() => isIndeterminate.value ? 'indeterminate' : (checked.value ? 'checked' : 'unchecked'))
const fromUnchecked = ref(false)
const canToggle = computed(() => !props.disabled && !props.readOnly)
const isTapPressed = ref(false)
let releaseTimer: ReturnType<typeof setTimeout> | undefined

function cancelRelease() {
  if (releaseTimer !== undefined) {
    clearTimeout(releaseTimer)
    releaseTimer = undefined
  }
}

watch(state, (_state, previous) => {
  fromUnchecked.value = previous === 'unchecked'
})

watch(canToggle, (enabled) => {
  if (!enabled) {
    cancelRelease()
    isTapPressed.value = false
  }
})
onDetached(cancelRelease)

function onToggle() {
  if (!canToggle.value) {
    return
  }

  // Match Switch: a quick tap still paints the circular state layer.
  cancelRelease()
  isTapPressed.value = true
  releaseTimer = setTimeout(() => {
    releaseTimer = undefined
    isTapPressed.value = false
  }, 105)

  const next = !checked.value
  if (props.modelValue == null) {
    localChecked.value = next
  }
  if (props.indeterminate == null) {
    localIndeterminate.value = false
  }
  emit('update:indeterminate', false)
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<template>
  <button
    class="md3e-checkbox"
    :class="{
      'md3e-checkbox--selected': selected,
      'md3e-checkbox--indeterminate': isIndeterminate,
      'md3e-checkbox--from-unchecked': fromUnchecked,
      'md3e-checkbox--disabled': disabled,
      'md3e-checkbox--invalid': invalid,
      'md3e-checkbox--pressed': isTapPressed && canToggle,
    }"
    size="mini"
    :disabled="disabled"
    aria-role="checkbox"
    :aria-label="ariaLabel || label || undefined"
    :aria-checked="isIndeterminate ? 'mixed' : (checked ? 'true' : 'false')"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readOnly ? 'true' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
    :aria-required="required ? 'true' : undefined"
    :hover-class="canToggle ? 'md3e-checkbox--touching' : 'none'"
    :hover-start-time="0"
    :hover-stay-time="80"
    hover-stop-propagation
    @tap.stop="onToggle"
  >
    <view class="md3e-checkbox__target" aria-hidden="true">
      <view class="md3e-checkbox__box">
        <view class="md3e-checkbox__mark">
          <view class="md3e-checkbox__stroke md3e-checkbox__stroke--first" />
          <view class="md3e-checkbox__stroke md3e-checkbox__stroke--second" />
        </view>
      </view>
      <view class="md3e-checkbox__state" />
    </view>
    <text
      v-if="label"
      class="md3e-checkbox__label"
      :class="{ 'md3e-checkbox__label--start': labelPosition === 'start' }"
    >
      {{ label }}
    </text>
  </button>
</template>

<style src="./checkbox.css"></style>
