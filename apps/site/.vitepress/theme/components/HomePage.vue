<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'
import SiteIcon from './SiteIcon.vue'
import catalog from '../../site/components.json'
import { repository } from '../../site/catalog.mjs'

const favorite = ref(false)
const notifications = ref(true)
const heroTab = ref('home')
const cardTab = ref('home')
const volume = ref(68)
const buttonCount = ref(0)
const demoSwitch = ref(true)
const featured = [
  { id: 'button', name: 'Button', label: '按钮', description: '用不同外观和尺寸表达操作的优先级。' },
  { id: 'switch', name: 'Switch', label: '开关', description: '打开或关闭一项设置，状态一目了然。' },
  { id: 'navigation-bar', name: 'Navigation Bar', label: '导航栏', description: '在几个主要页面之间快速切换。' },
]
const tabs = [
  { id: 'home', icon: 'home', label: '首页' },
  { id: 'favorite', icon: 'heart', label: '收藏' },
  { id: 'person', icon: 'person', label: '个人' },
]
const features = [
  { icon: 'phone', title: '为小程序适配', text: '适配小程序的原生组件体系、触控反馈和无障碍语义。', label: '查看接入方式', href: '/guide/getting-started.html' },
  { icon: 'palette', title: '统一的主题系统', text: '用 CSS 变量管理色彩角色，支持浅色、深色及局部主题。', label: '定制主题', href: '/guide/theming.html' },
  { icon: 'terminal', title: '熟悉的 Vue 写法', text: '使用 Vue 单文件组件，沿用插槽、事件和 v-model。', label: '查看组件用法', href: '/components/button.html' },
]
</script>

<template>
  <div class="site-home">
    <section class="home-hero" aria-labelledby="home-title">
      <div class="site-wrap hero-layout">
        <div class="hero-copy">
          <div class="hero-kicker"><SiteIcon name="sparkle" /> MATERIAL 3 EXPRESSIVE</div>
          <h1 id="home-title">md3e<span>-weapp</span></h1>
          <p class="hero-subtitle">微信小程序组件库</p>
          <p class="hero-description">将 Material 3 Expressive 带到微信小程序。<br class="hero-break"> 基于 weapp-vite 与 wevu，使用熟悉的 Vue 写法。</p>
          <div class="hero-actions">
            <a class="site-button site-button--primary" :href="withBase('/guide/getting-started.html')">快速开始 <SiteIcon name="arrow" /></a>
            <a class="site-button site-button--secondary" :href="withBase('/components/')"><SiteIcon name="grid" /> 浏览组件</a>
          </div>
          <div class="hero-details">
            <span><SiteIcon name="widgets" /> {{ catalog.length }} 个组件族</span>
            <span class="hero-details-divider" aria-hidden="true"></span>
            <a :href="repository">GitHub <SiteIcon name="external" /></a>
          </div>
        </div>

        <div class="hero-canvas" aria-label="组件交互演示">
          <div class="canvas-grid" aria-hidden="true"></div>
          <div class="canvas-art" aria-hidden="true"><span></span></div>
          <div class="canvas-orbit" aria-hidden="true"></div>
          <span class="canvas-spark" aria-hidden="true">✦</span>

          <div class="canvas-tile canvas-tile--actions">
            <span class="tile-caption">BUTTON</span>
            <button class="canvas-favorite" type="button" :aria-pressed="favorite" @click="favorite = !favorite">
              <SiteIcon :name="favorite ? 'check' : 'add'" /> {{ favorite ? '已收藏' : '添加收藏' }}
            </button>
          </div>

          <div class="canvas-tile canvas-tile--settings">
            <div class="tile-settings-label"><SiteIcon name="bell" /> <span>通知</span></div>
            <button type="button" class="demo-toggle" role="switch" :aria-checked="notifications" aria-label="通知" @click="notifications = !notifications"><span><SiteIcon v-if="notifications" name="check" /></span></button>
          </div>

          <div class="canvas-tile canvas-tile--slider">
            <label class="tile-caption" for="canvas-volume">SLIDER <output for="canvas-volume">{{ volume }}%</output></label>
            <input id="canvas-volume" v-model.number="volume" type="range" min="0" max="100" :style="{ '--range-value': `${volume}%` }" aria-label="音量">
          </div>

          <div class="canvas-tile canvas-tile--navigation" role="group" aria-label="导航栏预览">
            <button v-for="item in tabs" :key="item.id" type="button" :aria-pressed="heroTab === item.id" @click="heroTab = item.id">
              <span class="nav-glyph"><SiteIcon :name="item.icon" /></span>
              <span>{{ item.label }}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="site-wrap featured-section" aria-labelledby="featured-title">
      <div class="section-header">
        <div>
          <h2 id="featured-title">常用组件</h2>
          <p>点击预览体验交互，或进入文档查看用法和 API。</p>
        </div>
        <a class="section-link" :href="withBase('/components/')">查看全部组件 <SiteIcon name="arrow" /></a>
      </div>
      <div class="featured-grid">
        <article v-for="item in featured" :key="item.id" class="featured-card">
          <div class="featured-preview" :class="`featured-preview--${item.id}`">
            <button v-if="item.id === 'button'" type="button" class="preview-action" @click="buttonCount++"><SiteIcon :name="buttonCount ? 'check' : 'add'" /> <span aria-live="polite">{{ buttonCount ? `已点击 ${buttonCount} 次` : '点击试试' }}</span></button>
            <button v-else-if="item.id === 'switch'" type="button" class="demo-toggle" role="switch" :aria-checked="demoSwitch" aria-label="切换开关" @click="demoSwitch = !demoSwitch"><span><SiteIcon v-if="demoSwitch" name="check" /></span></button>
            <div v-else class="preview-navigation" role="group" aria-label="切换导航项">
              <button v-for="tab in tabs" :key="tab.id" type="button" :aria-label="tab.label" :aria-pressed="cardTab === tab.id" @click="cardTab = tab.id"><span class="nav-glyph"><SiteIcon :name="tab.icon" /></span></button>
            </div>
          </div>
          <a class="featured-info" :href="withBase(`/components/${item.id}.html`)">
            <div><h3>{{ item.name }} <span>{{ item.label }}</span></h3><p>{{ item.description }}</p></div>
            <span class="card-arrow"><SiteIcon name="arrow" /></span>
          </a>
        </article>
      </div>
    </section>

    <section class="site-wrap home-features" aria-label="开发指南">
      <a v-for="feature in features" :key="feature.title" class="home-feature" :href="withBase(feature.href)">
        <span class="home-feature-icon"><SiteIcon :name="feature.icon" /></span>
        <h2>{{ feature.title }}</h2>
        <p>{{ feature.text }}</p>
        <span class="home-feature-link">{{ feature.label }} <SiteIcon name="arrow" /></span>
      </a>
    </section>
  </div>
</template>
