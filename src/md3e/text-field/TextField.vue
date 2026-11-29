<script setup lang="ts">
import type { IconName } from '../icon/glyphs'
import type { TextFieldConfirmType, TextFieldLabelPosition, TextFieldType, TextFieldVariant } from './types'
import { computed, ref, watch } from 'wevu'
import Md3eIcon from '../icon/Icon.vue'

defineOptions({ name: 'Md3eTextField', options: { virtualHost: true } })

const props = withDefaults(defineProps<{
  modelValue?: string | null
  defaultValue?: string
  variant?: TextFieldVariant
  label?: string
  labelPosition?: TextFieldLabelPosition
  ariaLabel?: string
  placeholder?: string
  supportingText?: string
  error?: boolean
  errorMessage?: string
  disabled?: boolean
  required?: boolean
  multiline?: boolean
  maxLength?: number
  leadingIcon?: IconName
  trailingIcon?: IconName
  prefix?: string
  suffix?: string
  name?: string
  type?: TextFieldType
  confirmType?: TextFieldConfirmType
}>(), {
  modelValue: null,
  defaultValue: '',
  variant: 'filled',
  maxLength: -1,
  type: 'text',
  confirmType: 'done',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'input': [value: string]
  'focus': []
  'blur': []
  'confirm': [value: string]
}>()

defineComponentJson({ component: true })

const localValue = ref(props.defaultValue)
const value = computed(() => props.modelValue ?? localValue.value)
const focused = ref(false)
const focusRequested = ref(false)
const labelPosition = computed(() => props.labelPosition || (props.variant === 'outlined' ? 'cutout' : 'inside'))
const labelAbove = computed(() => labelPosition.value === 'above')
const labelCutout = computed(() => props.variant === 'outlined' && labelPosition.value === 'cutout' && !!props.label)
const labelInside = computed(() => !!props.label && !labelAbove.value && !labelCutout.value)
const labelFloats = computed(() => focused.value || value.value.length > 0)
const showAffixes = computed(() => !props.label || labelAbove.value || labelFloats.value)
const nativePlaceholder = computed(() => showAffixes.value ? props.placeholder : '')
const labelText = computed(() => props.label ? `${props.label}${props.required ? ' *' : ''}` : '')
const accessibleLabel = computed(() => props.ariaLabel || labelText.value || props.placeholder)
const showErrorMessage = computed(() => props.error && !!props.errorMessage)
const message = computed(() => showErrorMessage.value ? props.errorMessage : props.supportingText)

watch(() => props.disabled, (disabled) => {
  if (disabled) {
    focused.value = false
    focusRequested.value = false
  }
})

function requestFocus() {
  if (!props.disabled && !focused.value) {
    focusRequested.value = true
  }
}

function onNativeInput(event: WechatMiniprogram.Input) {
  if (props.disabled) {
    return
  }

  const next = event.detail.value
  if (props.modelValue == null) {
    localValue.value = next
  }
  emit('update:modelValue', next)
  emit('input', next)
}

function onNativeFocus() {
  focused.value = true
  emit('focus')
}

function onNativeBlur() {
  focused.value = false
  focusRequested.value = false
  emit('blur')
}

function onNativeConfirm(event: WechatMiniprogram.Input) {
  emit('confirm', event.detail.value)
}
</script>

<template>
  <view
    class="md3e-text-field"
    :class="{
      'md3e-text-field--outlined': variant === 'outlined',
      'md3e-text-field--cutout': labelCutout,
      'md3e-text-field--inside': labelInside,
      'md3e-text-field--floating': labelFloats,
      'md3e-text-field--focused': focused && !disabled,
      'md3e-text-field--error': error,
      'md3e-text-field--disabled': disabled,
      'md3e-text-field--multiline': multiline,
      'md3e-text-field--with-leading': leadingIcon,
      'md3e-text-field--with-trailing': trailingIcon,
    }"
  >
    <text v-if="labelAbove && labelText" class="md3e-text-field__label md3e-text-field__label--above" aria-hidden="true" @tap="requestFocus">
      {{ labelText }}
    </text>

    <view class="md3e-text-field__container" @tap="requestFocus">
      <view class="md3e-text-field__frame" aria-hidden="true" />
      <view v-if="labelCutout" class="md3e-text-field__outline-top" aria-hidden="true">
        <view class="md3e-text-field__outline-start" />
        <view class="md3e-text-field__outline-gap">
          <text class="md3e-text-field__label md3e-text-field__label--cutout">{{ labelText }}</text>
        </view>
        <view class="md3e-text-field__outline-end" />
      </view>
      <text v-if="labelInside" class="md3e-text-field__label md3e-text-field__label--inside" aria-hidden="true">
        {{ labelText }}
      </text>

      <view v-if="leadingIcon" class="md3e-text-field__icon" aria-hidden="true">
        <Md3eIcon :name="leadingIcon" :size="24" />
      </view>
      <view class="md3e-text-field__editor">
        <text v-if="showAffixes && prefix" class="md3e-text-field__affix">{{ prefix }}</text>
        <textarea
          v-if="multiline"
          class="md3e-text-field__input"
          :value="value"
          :name="name"
          :placeholder="nativePlaceholder"
          placeholder-class="md3e-text-field__placeholder"
          :maxlength="maxLength"
          :disabled="disabled"
          :focus="focusRequested"
          :confirm-type="confirmType"
          :aria-label="accessibleLabel"
          :aria-invalid="error ? 'true' : undefined"
          :aria-required="required ? 'true' : undefined"
          auto-height
          @input="onNativeInput"
          @focus="onNativeFocus"
          @blur="onNativeBlur"
          @confirm="onNativeConfirm"
        />
        <input
          v-else
          class="md3e-text-field__input"
          :value="value"
          :name="name"
          :type="type === 'password' ? 'text' : type"
          :password="type === 'password'"
          :placeholder="nativePlaceholder"
          placeholder-class="md3e-text-field__placeholder"
          :maxlength="maxLength"
          :disabled="disabled"
          :focus="focusRequested"
          :confirm-type="confirmType"
          :aria-label="accessibleLabel"
          :aria-invalid="error ? 'true' : undefined"
          :aria-required="required ? 'true' : undefined"
          @input="onNativeInput"
          @focus="onNativeFocus"
          @blur="onNativeBlur"
          @confirm="onNativeConfirm"
        >
        <text v-if="showAffixes && suffix" class="md3e-text-field__affix">{{ suffix }}</text>
      </view>
      <view v-if="trailingIcon" class="md3e-text-field__icon md3e-text-field__icon--trailing" aria-hidden="true">
        <Md3eIcon :name="trailingIcon" :size="24" />
      </view>
    </view>

    <view v-if="message || maxLength >= 0" class="md3e-text-field__footer">
      <text v-if="message" class="md3e-text-field__message" :aria-role="showErrorMessage ? 'alert' : undefined">
        {{ message }}
      </text>
      <text v-if="maxLength >= 0" class="md3e-text-field__counter" :aria-label="`已输入 ${value.length} 字，最多 ${maxLength} 字`">
        {{ value.length }}/{{ maxLength }}
      </text>
    </view>
  </view>
</template>

<style src="./text-field.css"></style>
