<script setup lang="ts">
import type { CarouselLayout, IconName } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eButton, Md3eCarousel, Md3eCarouselItem, Md3eIcon } from '../../md3e'

definePageJson({
  navigationBarTitleText: 'Carousel',
})

const examples: { layout: CarouselLayout, title: string }[] = [
  { layout: 'multi-browse', title: 'Multi-browse' },
  { layout: 'hero', title: 'Hero' },
  { layout: 'centered-hero', title: 'Centered Hero' },
  { layout: 'uncontained', title: 'Uncontained' },
  { layout: 'full-screen', title: 'Full-screen' },
]

const destinations: { id: string, title: string, icon: IconName, tone: string }[] = [
  { id: 'mountains', title: 'Mountains', icon: 'landscape', tone: 'primary' },
  { id: 'forest', title: 'Forest', icon: 'forest', tone: 'secondary' },
  { id: 'beach', title: 'Beach', icon: 'beach_access', tone: 'tertiary' },
  { id: 'sailing', title: 'Sailing', icon: 'sailing', tone: 'primary' },
  { id: 'hiking', title: 'Hiking', icon: 'hiking', tone: 'secondary' },
  { id: 'kayaking', title: 'Kayaking', icon: 'kayaking', tone: 'tertiary' },
]

const layout = ref<CarouselLayout>('multi-browse')
const current = ref(2)
const selectedDestination = ref('')
const currentExample = computed(() => examples.find(example => example.layout === layout.value))

function selectLayout(nextLayout: CarouselLayout) {
  if (nextLayout !== layout.value) {
    current.value = nextLayout === 'multi-browse' ? 2 : 0
    layout.value = nextLayout
  }
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Carousel</text>
      <text class="component-demo__intro">左右拖动多卡布局，卡片会随手势变宽或收窄。</text>
    </view>

    <view class="carousel-demo__layouts">
      <Md3eButton
        v-for="example in examples"
        :key="example.layout"
        variant="tonal"
        size="xs"
        :selected="layout === example.layout"
        @tap="selectLayout(example.layout)"
      >
        {{ example.title }}
      </Md3eButton>
    </view>

    <view class="carousel-demo__frame">
      <Md3eCarousel
        v-model="current"
        :aria-label="currentExample?.title"
        :items="destinations"
        :layout="layout"
        :height="layout === 'full-screen' ? 320 : 206"
        :item-width="184"
      >
        <template #item="{ item }">
          <Md3eCarouselItem interactive :aria-label="`查看${item.title}`" @action="selectedDestination = item.title">
            <view class="carousel-demo__tile" :class="`carousel-demo__tile--${item.tone}`">
              <Md3eIcon :name="item.icon" :size="24" />
              <text class="carousel-demo__tile-label">{{ item.title }}</text>
            </view>
          </Md3eCarouselItem>
        </template>
      </Md3eCarousel>
    </view>

    <view v-if="layout !== 'uncontained'" class="carousel-demo__controls">
      <Md3eButton size="xs" variant="outlined" :disabled="current === 0" @tap="current -= 1">
        上一页
      </Md3eButton>
      <text class="carousel-demo__position">{{ current + 1 }} / {{ destinations.length }}</text>
      <Md3eButton size="xs" variant="outlined" :disabled="current === destinations.length - 1" @tap="current += 1">
        下一页
      </Md3eButton>
    </view>
    <text v-if="selectedDestination" class="component-demo__note">已点按{{ selectedDestination }}</text>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.carousel-demo__layouts {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
  margin: 12px 0 8px;
}

.carousel-demo__frame {
  padding: 20px 14px;
  background: var(--md3e-color-surface);
  border: 1px solid var(--md3e-color-outline-variant);
  border-radius: 16px;
}

.carousel-demo__tile {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 2px;
  font-size: 13px;
}

.carousel-demo__tile--primary {
  color: var(--md3e-color-on-primary-container);
  background: var(--md3e-color-primary-container);
}

.carousel-demo__tile--secondary {
  color: var(--md3e-color-on-secondary-container);
  background: var(--md3e-color-secondary-container);
}

.carousel-demo__tile-label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
  white-space: nowrap;
}

.carousel-demo__tile--tertiary {
  color: var(--md3e-color-on-tertiary-container);
  background: var(--md3e-color-tertiary-container);
}

.carousel-demo__controls {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
}

.carousel-demo__position {
  font-size: 14px;
  color: var(--md3e-color-on-surface-variant);
}
</style>
