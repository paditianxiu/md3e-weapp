<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import SiteIcon from './SiteIcon.vue'
import catalog from '../../site/components.json'
import { categories } from '../../site/catalog.mjs'

const selectedCategory = ref('all')
const query = ref('')
const componentById = new Map(catalog.map(component => [component.id, component]))
const matches = computed(() => {
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return categories
    .filter(category => selectedCategory.value === 'all' || category.id === selectedCategory.value)
    .map(category => ({
      ...category,
      components: category.families.map(id => componentById.get(id)).filter(component => {
        const terms = [component.title, component.id, component.description, ...component.names].join(' ').toLowerCase()
        return words.every(word => terms.includes(word))
      }),
    }))
    .filter(category => category.components.length > 0)
})
const matchCount = computed(() => matches.value.reduce((sum, group) => sum + group.components.length, 0))
</script>

<template>
  <main class="site-wrap catalog" aria-labelledby="catalog-title">
    <div class="catalog-header">
      <h1 id="catalog-title">组件总览</h1>
      <p>按分类浏览 {{ catalog.length }} 个组件族，查看微信开发者工具截图、API 与示例代码。</p>
    </div>
    <div class="catalog-toolbar">
      <input v-model="query" type="search" aria-label="筛选组件" placeholder="搜索组件名称，如 Button 或开关">
      <span role="status">{{ matchCount }} 个组件族</span>
    </div>
    <div class="catalog-filters" role="group" aria-label="组件分类">
      <button type="button" :aria-pressed="selectedCategory === 'all'" @click="selectedCategory = 'all'">全部</button>
      <button v-for="category in categories" :key="category.id" type="button" :aria-pressed="selectedCategory === category.id" @click="selectedCategory = category.id">{{ category.label }}</button>
    </div>
    <div v-if="!matches.length" class="catalog-empty">
      <p>没有找到符合条件的组件。</p>
      <button type="button" class="site-button site-button--secondary" @click="query = ''; selectedCategory = 'all'">清除筛选</button>
    </div>
    <section v-for="group in matches" :key="group.id" class="catalog-group" :aria-labelledby="`group-${group.id}`">
      <h2 :id="`group-${group.id}`">{{ group.label }}</h2>
      <div class="catalog-grid">
        <a v-for="component in group.components" :key="component.id" class="catalog-card" :href="withBase(`/components/${component.id}.html`)">
          <div class="catalog-preview"><img :src="withBase(component.asset)" alt="" width="280" height="136" loading="lazy"></div>
          <div class="catalog-card-meta"><h3>{{ component.title }}</h3><SiteIcon name="arrow" /></div>
        </a>
      </div>
    </section>
  </main>
</template>
