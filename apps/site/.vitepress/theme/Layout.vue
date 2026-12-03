<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import HomePage from './components/HomePage.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
</script>

<template>
  <Layout>
    <template #nav-bar-title-before>
      <span class="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
    </template>
    <template #home-hero-before>
      <HomePage v-if="frontmatter.layout === 'home'" />
    </template>
  </Layout>
</template>
