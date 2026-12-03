<script setup>
import { computed } from 'vue'

const props = defineProps({ name: { type: String, required: true } })
const glyphs = {
  add: 189, arrow: 746, external: 3817, sparkle: 831, check: 839, heart: 1086,
  home: 1353, bell: 1004, palette: 554, person: 2263, phone: 978,
  terminal: 1719, sliders: 579, grid: 1174, widgets: 252,
}
const glyph = computed(() => String.fromCodePoint(0xf1000 + glyphs[props.name]))
</script>

<template>
  <span class="site-icon" aria-hidden="true">{{ glyph }}</span>
</template>

<style>
@font-face {
  font-family: 'Site Material Symbols';
  src: url('./material-symbols.woff2') format('woff2');
  font-display: block;
}
.site-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  font-family: 'Site Material Symbols';
  font-size: var(--icon-size, 20px);
  font-weight: 400;
  line-height: 1;
  speak: never;
}
</style>
