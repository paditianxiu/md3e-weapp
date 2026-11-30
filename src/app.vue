<script setup lang="ts">
import autoRoutes from 'weapp-vite/auto-routes'

defineAppJson({
  pages: autoRoutes.pages,
  subPackages: autoRoutes.subPackages,
  window: {
    navigationBarTitleText: 'md3e',
    navigationBarBackgroundColor: '#fdf7ff',
    navigationBarTextStyle: 'black',
  },
  style: 'v2',
  componentFramework: 'glass-easel',
  sitemapLocation: 'sitemap.json',
})
</script>

<style>
@import './md3e/theme.css';

page {
  color: #1d1b20;
  background: #fdf7ff;
}
</style>
