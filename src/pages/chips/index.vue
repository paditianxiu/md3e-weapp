<script setup lang="ts">
import type { ChipValue } from '../../md3e'
import { ref } from 'wevu'
import { Md3eButton, Md3eChipSet, Md3eFilterChip, Md3eInputChip, Md3eInputChipGroup, Md3eSuggestionChip } from '../../md3e'

definePageJson({ navigationBarTitleText: 'Chips' })

const reply = ref('还未选择回复')
const vegetarian = ref(false)
const saved = ref(true)
const people = ref([
  { id: 'ada', name: 'Ada Lovelace', initials: 'AL' },
  { id: 'grace', name: 'Grace Hopper', initials: 'GH' },
  { id: 'alan', name: 'Alan Turing', initials: 'AT' },
])
const selectedPeople = ref<ChipValue[]>(['ada'])
const priority = ref<ChipValue[]>(['normal'])
const removed = ref('')

function removePeople(values: ChipValue[]) {
  removed.value = people.value.filter(person => values.includes(person.id)).map(person => person.name).join('、')
  people.value = people.value.filter(person => !values.includes(person.id))
  selectedPeople.value = selectedPeople.value.filter(value => !values.includes(value))
}

function resetPeople() {
  people.value = [
    { id: 'ada', name: 'Ada Lovelace', initials: 'AL' },
    { id: 'grace', name: 'Grace Hopper', initials: 'GH' },
    { id: 'alan', name: 'Alan Turing', initials: 'AT' },
  ]
  selectedPeople.value = ['ada']
  removed.value = ''
}
</script>

<template>
  <view class="component-demo">
    <view class="component-demo__hero">
      <text class="component-demo__title">Chips</text>
      <text class="component-demo__intro">建议回复、筛选条件和可选择、可移除的输入项。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">SuggestionChip</text>
      <Md3eChipSet aria-label="建议回复">
        <Md3eSuggestionChip @tap="reply = '好的，没问题'">好的，没问题</Md3eSuggestionChip>
        <Md3eSuggestionChip variant="elevated" icon="chat" @tap="reply = '稍后回复你'">稍后回复你</Md3eSuggestionChip>
        <Md3eSuggestionChip icon="lightbulb" disabled>暂不可用</Md3eSuggestionChip>
      </Md3eChipSet>
      <text class="component-demo__note">{{ reply }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">FilterChip</text>
      <Md3eChipSet aria-label="筛选条件">
        <Md3eFilterChip v-model="vegetarian">素食</Md3eFilterChip>
        <Md3eFilterChip v-model="saved" leading-icon="bookmark">已收藏</Md3eFilterChip>
        <Md3eFilterChip trailing-icon="arrow_drop_down">更多条件</Md3eFilterChip>
        <Md3eFilterChip variant="elevated" leading-icon="home">附近</Md3eFilterChip>
      </Md3eChipSet>
      <text class="component-demo__note">素食{{ vegetarian ? '已选择' : '未选择' }}，收藏{{ saved ? '已选择' : '未选择' }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">Expressive 圆角变化</text>
      <Md3eChipSet aria-label="Expressive 筛选">
        <Md3eFilterChip expressive>默认</Md3eFilterChip>
        <Md3eFilterChip expressive default-selected>已选择</Md3eFilterChip>
        <Md3eFilterChip expressive leading-icon="home" trailing-icon="expand_more">位置</Md3eFilterChip>
        <Md3eFilterChip expressive variant="elevated" leading-icon="favorite">偏好</Md3eFilterChip>
      </Md3eChipSet>
      <text class="component-demo__note">默认 12px 圆角，选中为胶囊形，按压时变为 8px 圆角。</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">InputChip 与 InputChipGroup</text>
      <Md3eInputChipGroup
        v-model="selectedPeople"
        selection-mode="multiple"
        expressive
        removable
        aria-label="收件人"
        @remove="removePeople"
      >
        <Md3eInputChip
          v-for="person in people"
          :key="person.id"
          :value="person.id"
          :label="person.name"
          :avatar-text="person.initials"
        />
      </Md3eInputChipGroup>
      <text class="component-demo__note">{{ people.length }} 位收件人，已选 {{ selectedPeople.length }} 位</text>
      <text v-if="removed" class="component-demo__note">已移除 {{ removed }}</text>
      <Md3eButton variant="text" size="xs" @tap="resetPeople">重置收件人</Md3eButton>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">单选与禁止清空</text>
      <Md3eInputChipGroup
        v-model="priority"
        selection-mode="single"
        disallow-empty-selection
        :disabled-values="['urgent']"
        aria-label="优先级"
      >
        <Md3eInputChip value="low" label="低" />
        <Md3eInputChip value="normal" label="普通" />
        <Md3eInputChip value="high" label="高" />
        <Md3eInputChip value="urgent" label="紧急（不可用）" />
      </Md3eInputChipGroup>
      <text class="component-demo__note">当前优先级：{{ priority[0] }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">只移除，不选择</text>
      <Md3eInputChipGroup removable single-line aria-label="已添加的标签" @remove="removed = String($event[0])">
        <Md3eInputChip value="design" label="设计" leading-icon="palette" />
        <Md3eInputChip value="travel" label="旅行" leading-icon="flight" />
        <Md3eInputChip value="work" label="工作" leading-icon="work" :removable="false" />
      </Md3eInputChipGroup>
      <text class="component-demo__note">移除事件只发出请求，列表由父组件更新。最近请求：{{ removed || '无' }}</text>
    </view>

    <view class="component-demo__section">
      <text class="component-demo__heading">禁用与只读</text>
      <Md3eChipSet aria-label="不可用的筛选">
        <Md3eFilterChip disabled>禁用</Md3eFilterChip>
        <Md3eFilterChip disabled default-selected expressive>选中，禁用</Md3eFilterChip>
        <Md3eFilterChip disabled variant="elevated">阴影，禁用</Md3eFilterChip>
        <Md3eFilterChip read-only default-selected>只读</Md3eFilterChip>
      </Md3eChipSet>
      <Md3eInputChipGroup disabled removable selection-mode="multiple" :default-value="['locked']" aria-label="锁定的输入项">
        <Md3eInputChip value="locked" label="已选，禁用" avatar-text="锁" />
        <Md3eInputChip value="disabled" label="禁用" leading-icon="lock" />
      </Md3eInputChipGroup>
    </view>

    <view class="component-demo__section chips-demo__dark md3e-theme--dark">
      <text class="component-demo__heading">深色主题</text>
      <Md3eChipSet aria-label="深色标签">
        <Md3eSuggestionChip icon="lightbulb" variant="elevated">试试这个</Md3eSuggestionChip>
        <Md3eFilterChip expressive default-selected>已选择</Md3eFilterChip>
        <Md3eFilterChip disabled>禁用</Md3eFilterChip>
      </Md3eChipSet>
      <Md3eInputChipGroup expressive removable selection-mode="multiple" :default-value="['dark']" aria-label="深色输入项">
        <Md3eInputChip value="dark" label="输入标签" avatar-text="M" />
      </Md3eInputChipGroup>
    </view>
  </view>
</template>

<style src="../../styles/component-demo.css"></style>

<style>
.chips-demo__dark {
  color: var(--md3e-color-on-surface);
  background: var(--md3e-color-surface-container-low);
}
</style>
