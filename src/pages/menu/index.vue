<script setup lang="ts">
import type { MenuValue, MenuVariant } from '../../md3e'
import { computed, ref } from 'wevu'
import { Md3eButton, Md3eIconButton, Md3eMenu, Md3eMenuItem, Md3eMenuSection, Md3eMenuTrigger, Md3eSwitch } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Menu' })
const variants: MenuVariant[] = ['standard', 'vibrant', 'baseline']
const sort = ref<MenuValue[]>(['recent'])
const filters = ref<MenuValue[]>(['photos'])
const open = ref(false)
const disabled = ref(false)
const lastAction = ref('尚未执行操作')
const lastDismiss = ref('尚未关闭')
const labels: Record<string, string> = {
  'recent': '最近修改',
  'name': '名称',
  'size': '文件大小',
  'photos': '照片',
  'videos': '视频',
  'documents': '文档',
  'audio': '音频',
  'edit': '编辑',
  'share': '分享',
  'download': '下载',
  'favorite': '收藏',
  'archive': '归档',
  'settings': '设置',
  'cut': '剪切',
  'copy': '复制',
  'new-file': '新建文件',
  'new-folder': '新建文件夹',
  'rename': '重命名',
  'move': '移动到',
  'details': '查看详情',
  'rtl-edit': '编辑',
  'rtl-share': '分享',
}
const sortLabel = computed(() => labels[String(sort.value[0])] ?? '未选择')
const filterLabel = computed(() => filters.value.map(value => labels[String(value)] ?? String(value)).join('、') || '未选择类型')
const longItems = Array.from({ length: 18 }, (_, index) => ({ value: index + 1, label: `历史记录 ${index + 1}` }))
function onAction(value: MenuValue) {
  lastAction.value = `执行了：${typeof value === 'number' ? `历史记录 ${value}` : labels[value] ?? value}`
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Menu</text>
      <text class="component-demo__intro">用菜单承载相关操作，以分组组织内容。支持就地展示、锚点弹出，以及单项和多项选择。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">弹出菜单</text>
      <view class="menu-demo__triggers">
        <Md3eMenuTrigger v-model="open" :disabled="disabled" aria-label="文件操作" @dismiss="lastDismiss = $event">
          <template #trigger>
            <Md3eButton :disabled="disabled">文件操作</Md3eButton>
          </template>
          <Md3eMenu aria-label="文件操作" @action="onAction">
            <Md3eMenuItem value="edit" icon="edit" label="编辑" supporting-text="修改文件内容" />
            <Md3eMenuItem value="share" icon="share" label="分享" />
            <Md3eMenuItem value="download" icon="download" label="下载" trailing-text="12 MB" />
            <Md3eMenuItem value="delete" icon="delete" label="删除" disabled />
          </Md3eMenu>
        </Md3eMenuTrigger>
        <Md3eMenuTrigger :width="208" aria-label="更多操作">
          <template #trigger><Md3eIconButton icon="more_vert" aria-label="更多操作" /></template>
          <Md3eMenu variant="vibrant" aria-label="更多操作" @action="onAction">
            <Md3eMenuItem value="favorite" icon="favorite" label="收藏" />
            <Md3eMenuItem value="archive" icon="archive" label="归档" />
            <Md3eMenuItem value="settings" icon="settings" label="设置" />
          </Md3eMenu>
        </Md3eMenuTrigger>
      </view>
      <Md3eSwitch v-model="disabled" label="禁用文件菜单" />
      <text class="component-demo__note">{{ lastAction }} · 关闭原因：{{ lastDismiss }}</text>
      <text class="component-demo__note">点击空白处或系统返回关闭；靠近屏幕边缘时自动调整位置。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">三种外观</text>
      <view v-for="variant in variants" :key="variant" class="menu-demo__example">
        <text class="component-demo__group-label">{{ variant }}</text>
        <Md3eMenu :variant="variant" aria-label="编辑操作" @action="onAction">
          <Md3eMenuItem value="cut" icon="content_cut" trailing-text="剪切" label="剪切所选内容" />
          <Md3eMenuItem value="copy" icon="content_copy" label="复制" />
          <Md3eMenuItem value="paste" icon="content_paste" label="粘贴" disabled />
        </Md3eMenu>
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">MenuSection 分组</text>
      <Md3eMenu variant="vibrant" aria-label="文件管理" @action="onAction">
        <Md3eMenuSection title="创建" divider>
          <Md3eMenuItem value="new-file" icon="note_add" label="新建文件" supporting-text="创建空白文档" />
          <Md3eMenuItem value="new-folder" icon="create_new_folder" label="新建文件夹" />
        </Md3eMenuSection>
        <Md3eMenuSection title="管理" divider>
          <Md3eMenuItem value="rename" icon="edit" label="重命名" />
          <Md3eMenuItem value="move" icon="drive_file_move" label="移动到" trailing-icon="chevron_right" />
        </Md3eMenuSection>
        <Md3eMenuSection aria-label="其他操作">
          <Md3eMenuItem value="details" icon="info" label="查看详情" />
        </Md3eMenuSection>
      </Md3eMenu>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">单选排序</text>
      <Md3eMenuTrigger aria-label="更改排序">
        <template #trigger><Md3eButton variant="tonal">排序：{{ sortLabel }}</Md3eButton></template>
        <Md3eMenu v-model="sort" selection-mode="single" disallow-empty-selection aria-label="排序方式">
          <Md3eMenuItem value="recent" checked-icon="check" label="最近修改" />
          <Md3eMenuItem value="name" checked-icon="check" label="名称" />
          <Md3eMenuItem value="size" checked-icon="check" label="文件大小" />
        </Md3eMenu>
      </Md3eMenuTrigger>
      <text class="component-demo__note">选中后关闭，并且始终保留一个排序方式。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">多选筛选</text>
      <Md3eMenuTrigger aria-label="筛选内容">
        <template #trigger><Md3eButton variant="outlined">筛选（{{ filters.length }}）</Md3eButton></template>
        <Md3eMenu v-model="filters" selection-mode="multiple" :disabled-values="['audio']" aria-label="内容类型">
          <Md3eMenuSection title="内容类型" divider>
            <Md3eMenuItem value="photos" icon="image" checked-icon="check" label="照片" />
            <Md3eMenuItem value="videos" icon="videocam" checked-icon="check" label="视频" />
            <Md3eMenuItem value="documents" icon="description" checked-icon="check" label="文档" />
            <Md3eMenuItem value="audio" icon="music_note" checked-icon="check" label="音频" supporting-text="暂不可用" />
          </Md3eMenuSection>
        </Md3eMenu>
      </Md3eMenuTrigger>
      <text class="component-demo__note">已选：{{ filterLabel }}。多选默认保持打开，可点击外部关闭。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">长列表与位置</text>
      <view class="menu-demo__triggers menu-demo__edges">
        <Md3eMenuTrigger position="above" aria-label="历史记录">
          <template #trigger><Md3eButton variant="tonal">向上展开</Md3eButton></template>
          <Md3eMenu variant="baseline" aria-label="历史记录" @action="onAction">
            <Md3eMenuItem v-for="item in longItems" :key="item.value" :value="item.value" :label="item.label" icon="history" />
          </Md3eMenu>
        </Md3eMenuTrigger>
        <Md3eMenuTrigger direction="rtl" position="start" :width="200" :offset="{ x: 4, y: 0 }" aria-label="RTL 菜单">
          <template #trigger><Md3eButton variant="outlined">RTL</Md3eButton></template>
          <Md3eMenu aria-label="RTL 示例" @action="onAction">
            <Md3eMenuItem value="rtl-edit" icon="edit" label="编辑" trailing-text="操作" />
            <Md3eMenuItem value="rtl-share" icon="share" label="分享" />
          </Md3eMenu>
        </Md3eMenuTrigger>
      </view>
      <text class="component-demo__note">{{ lastAction }}</text>
    </view>

    <view class="component-demo__section md3e-theme--dark menu-demo__dark">
      <text class="component-demo__heading">深色主题</text>
      <Md3eMenu variant="vibrant" selection-mode="single" :default-value="['favorite']" aria-label="深色主题示例">
        <Md3eMenuItem value="favorite" icon="favorite" checked-icon="check" label="收藏" />
        <Md3eMenuItem value="notifications" icon="notifications" checked-icon="check" label="通知" />
        <Md3eMenuItem value="settings" icon="settings" label="设置" disabled />
      </Md3eMenu>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.menu-demo__triggers {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 8px 0;
}

.menu-demo__edges {
  justify-content: space-between;
}

.menu-demo__example {
  margin-top: 16px;
}

.menu-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface);
}
</style>
