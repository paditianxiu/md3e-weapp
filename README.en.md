English | [简体中文](README.md)

<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/icons/header-en-dark.svg">
    <img width="760" src="docs/images/icons/header-en-light.svg" alt="md3e-weapp: Material 3 Expressive component library for WeChat mini programs">
  </picture>
</h1>

Built on [weapp-vite](https://vite.weapp.dev/) and [wevu](https://vite.weapp.dev/wevu/) · 35 component families · 60 components

<p>
  <a href="#quick-start"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/icons/button-quick-start-en-dark.svg"><img height="52" src="docs/images/icons/button-quick-start-en-light.svg" alt="Quick Start"></picture></a>
  &nbsp;
  <a href="docs/ai/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/icons/button-docs-en-dark.svg"><img height="52" src="docs/images/icons/button-docs-en-light.svg" alt="Component Docs"></picture></a>
</p>

<p align="center">
<img src="docs/images/showcase.png" width="100%" alt="Component showcase: navigation bar, button group, side sheet and carousel" />
</p>

</div>

## Introduction

md3e-weapp brings the Material 3 Expressive visual language to WeChat mini programs: complete color-role tokens, a five-step size system, expressive motion and shape changes, plus adapted touch feedback and accessibility semantics. Every component is written as a Vue single-file component running on top of the native mini-program component system, with no rendering capability beyond the WebView.

Design and sizing follow the open-source project `m3exp-web` (Kyra Labs / AndroidX Compose Material3, Apache-2.0); icons are Material Symbols Rounded.

## Features

- **35 component families, 60 components**: buttons, icons, chips, selection controls, inputs, sheets, navigation and feedback — ready to use.
- **Unified theme system**: `src/md3e/theme.css` exposes every Material 3 color role as CSS variables; add `md3e-theme--dark` to any container to switch everything inside it to dark.
- **Full icon font built in**: all 4,301 Material Symbols Rounded names available offline, with a `fill` toggle.
- **Consistent `v-model` conventions**: controlled / uncontrolled usage, event ordering, and disabled / read-only semantics are identical across the library.
- **Accessibility first**: interactive components ship `aria-label`, `aria-role` and state attributes; touch targets are at least 48px.
- **Controlled bundle size**: larger components ship with the demo subpackage, keeping the main package within WeChat's size limit.

## Components

Every component family ships with a demo page. The screenshots below come from real renders in WeChat DevTools.

### Actions

<p align="center">
<img src="docs/images/components/button.png" width="63%" alt="" />
</p>

**Button** `Md3eButton` — Five variants, five sizes, round / square, togglable

<p align="center">
<img src="docs/images/components/icon-button.png" width="54%" alt="" />
</p>

**IconButton** `Md3eIconButton` — Icon action button with four widths and toggle state

<p align="center">
<img src="docs/images/components/button-group.png" width="83%" alt="" />
</p>

**ButtonGroup** `Md3eButtonGroup` · `Md3eButtonGroupItem` — Standard and connected groups, single / multiple selection

<p align="center">
<img src="docs/images/components/split-button.png" width="83%" alt="" />
</p>

**SplitButton** `Md3eSplitButton` — Primary action with a dropdown menu

<p align="center">
<img src="docs/images/components/segmented-button.png" width="60%" alt="" />
</p>

**SegmentedButton** `Md3eSegmentedButton` + single / multi rows — Connected outline segments

<p align="center">
<img src="docs/images/components/fab.png" width="57%" alt="" />
</p>

**Fab / ExtendedFab** `Md3eFab` · `Md3eExtendedFab` — Floating action buttons and an expandable extended FAB

<p align="center">
<img src="docs/images/components/fab-menu.png" width="88%" alt="" />
</p>

**FabMenu** `Md3eFabMenu` — FAB-triggered menu that reveals items one by one


### Icons and badges

<p align="center">
<img src="docs/images/components/icon.png" width="90%" alt="" />
</p>

**Icon** `Md3eIcon` — Complete Material Symbols catalog

<p align="center">
<img src="docs/images/components/badged-box.png" width="20%" alt="" />
</p>

**Badge / BadgedBox** `Md3eBadge` · `Md3eBadgedBox` — Dots, counts and short text badges


### Containers and layout

<p align="center">
<img src="docs/images/components/card.png" width="86%" alt="" />
</p>

**Card** `Md3eCard` — Filled, elevated and outlined cards

<p align="center">
<img src="docs/images/components/divider.png" width="83%" alt="" />
</p>

**Divider** `Md3eDivider` — Horizontal and vertical separators

<p align="center">
<img src="docs/images/components/carousel.png" width="90%" alt="" />
</p>

**Carousel** `Md3eCarousel` · `Md3eCarouselItem` — Multi-browse, hero, free-scroll and full-screen layouts

<p align="center">
<img src="docs/images/components/modal-bottom-sheet.png" width="49%" alt="" />
</p>

**ModalBottomSheet** `Md3eModalBottomSheet` — Draggable, expandable modal bottom sheet

<p align="center">
<img src="docs/images/components/side-sheet.png" width="83%" alt="" />
</p>

**SideSheet** `Md3eSideSheet` — Standard and modal side panels


### Selection and input

<p align="center">
<img src="docs/images/components/checkbox.png" width="90%" alt="" />
</p>

**Checkbox** `Md3eCheckbox` — Checked, indeterminate and select-all linking

<p align="center">
<img src="docs/images/components/radio.png" width="58%" alt="" />
</p>

**Radio / RadioGroup** `Md3eRadio` · `Md3eRadioGroup` — Exclusive selection, vertical / horizontal layout

<p align="center">
<img src="docs/images/components/switch.png" width="72%" alt="" />
</p>

**Switch** `Md3eSwitch` — Switch with icons and a label

<p align="center">
<img src="docs/images/components/slider.png" width="79%" alt="" />
</p>

**Slider** `Md3eSlider` — Continuous / stepped, centered track, vertical sliders

<p align="center">
<img src="docs/images/components/text-field.png" width="83%" alt="" />
</p>

**TextField** `Md3eTextField` — Filled and outlined text input

<p align="center">
<img src="docs/images/components/date-picker.png" width="84%" alt="" />
</p>

**DatePicker** `Md3eDatePicker` · `Md3eDatePickerDialog` — Calendar picker, manual input and dialog

<p align="center">
<img src="docs/images/components/time-picker.png" width="83%" alt="" />
</p>

**TimePicker** `Md3eTimePicker` · `Md3eTimeInput` · `Md3eTimePickerDialog` — Clock dial, text input and dialog

<p align="center">
<img src="docs/images/components/assist-chip.png" width="62%" alt="" />
</p>

**AssistChip** `Md3eAssistChip` — Chip for quick auxiliary actions

<p align="center">
<img src="docs/images/components/chips.png" width="66%" alt="" />
</p>

**Chips** `Md3eChipSet` · `Md3eSuggestionChip` · `Md3eFilterChip` · `Md3eInputChip` · `Md3eInputChipGroup` — Suggestion, filter and removable input chips

<p align="center">
<img src="docs/images/components/menu.png" width="64%" alt="" />
</p>

**Menu** `Md3eMenu` · `Md3eMenuItem` · `Md3eMenuSection` · `Md3eMenuTrigger` — Dropdown menus with groups and selection


### Feedback

<p align="center">
<img src="docs/images/components/alert-dialog.png" width="65%" alt="" />
</p>

**AlertDialog** `Md3eAlertDialog` — Prompt and confirmation dialog

<p align="center">
<img src="docs/images/components/full-screen-dialog.png" width="59%" alt="" />
</p>

**FullScreenDialog** `Md3eFullScreenDialog` — Full-screen editing dialog

<p align="center">
<img src="docs/images/components/snackbar.png" width="82%" alt="" />
</p>

**Snackbar** `Md3eSnackbar` — Bottom toast with an optional action

<p align="center">
<img src="docs/images/components/tooltip.png" width="26%" alt="" />
</p>

**Tooltip** `Md3eTooltipTrigger` · `Md3ePlainTooltip` · `Md3eRichTooltip` — Long-press / tap tooltips, plain and rich

<p align="center">
<img src="docs/images/components/progress.png" width="80%" alt="" />
</p>

**Progress** `Md3eLinearProgress` · `Md3eCircularProgress` — Determinate / indeterminate progress, flat and wavy

<p align="center">
<img src="docs/images/components/loading-indicator.png" width="81%" alt="" />
</p>

**LoadingIndicator** `Md3eLoadingIndicator` — Shape-morphing loading indicator

<p align="center">
<img src="docs/images/components/pull-to-refresh.png" width="83%" alt="" />
</p>

**PullToRefresh** `Md3ePullToRefresh` — Pull-to-refresh container


### Navigation

<p align="center">
<img src="docs/images/components/tabs.png" width="83%" alt="" />
</p>

**Tabs** `Md3eTabs` · `Md3eTab` · `Md3eTabPanel` — Primary and secondary tabs with linked panels

<p align="center">
<img src="docs/images/components/top-app-bar.png" width="80%" alt="" />
</p>

**TopAppBar** `Md3eTopAppBar` — App bars in five variants with scroll behavior

<p align="center">
<img src="docs/images/components/navigation-bar.png" width="88%" alt="" />
</p>

**NavigationBar** `Md3eNavigationBar` · `Md3eShortNavigationBar` — Bottom navigation bars with badges

<p align="center">
<img src="docs/images/components/navigation-rail.png" width="88%" alt="" />
</p>

**NavigationRail** `Md3eNavigationRail` · `Md3eWideNavigationRail` · `Md3eModalWideNavigationRail` — Navigation rails, expandable and modal


## Quick start

### Requirements

- Node.js `^22.23.4 || ^24.22.1 || >=26.12.1`
- pnpm (the `pnpm-workspace.yaml` uses the pnpm ≥ 12.11.0 `skills` config)
- [WeChat DevTools](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html), signed in with its service port enabled

### Install and run

```bash
pnpm install          # Install dependencies; the postinstall runs weapp-vite prepare
pnpm approve          # Optional: review AI skills bundled with dependencies

pnpm dev              # Development build with watch
pnpm dev:open         # Build and open WeChat DevTools
pnpm build            # Production build into dist/, prints package sizes
pnpm open             # Open WeChat DevTools (imports the root project.config.json)
```

DevTools runs in guest mode (`appid` is `touristappid`), so the demo app previews without extra setup.

### Using the components in your project

This repository is not published to npm yet; consume it from source:

1. Your project must be based on `weapp-vite` + `wevu` (Vue single-file components).
2. Copy [`src/md3e/`](src/md3e/) into your `src/`. For components that ship with the demo subpackage (Slider, Progress, LoadingIndicator, Menu, SplitButton, Carousel, PullToRefresh, DatePicker, TimePicker, AlertDialog, FullScreenDialog, the NavigationRail family, ShortNavigationBar), also copy the matching folders from [`src/pages/components/`](src/pages/components/) and keep the relative paths in [`src/md3e/index.ts`](src/md3e/index.ts) intact.
3. Import the theme in your app entry.

```vue
<!-- app.vue -->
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
})
</script>

<style>
@import './md3e/theme.css';

page {
  color: #1d1b20;
  background: #fdf7ff;
}
</style>
```

All components and types are imported from the `md3e` barrel:

```vue
<script setup lang="ts">
import type { IconName } from '../md3e'
import { Md3eButton, Md3eIcon } from '../md3e'
</script>
```

### Theming

Theme tokens live in [`src/md3e/theme.css`](src/md3e/theme.css). Add `md3e-theme--dark` to any container to switch every component inside it to dark; component-level variables such as `--md3e-button-icon-size` or `--md3e-progress-color` can be overridden on ancestor containers.

```vue
<view class="md3e-theme--dark" style="padding: 16px;">
  <Md3eButton variant="tonal">Button on the dark theme</Md3eButton>
</view>
```

## Component usage

The examples below are taken from the demo pages; the full API (props, events, slots, CSS variables, behavior) lives in the [component docs](docs/ai/README.md#component-index).

### Actions

#### Button

<p align="center">
<img src="docs/images/components/button.png" width="400" alt="Button close-up" />
</p>

Five variants, five sizes, round / square; passing `v-model:selected` turns it into a toggle button. Pressed feedback uses a state layer and the touch target is at least 48px in both dimensions.

```vue
<script setup lang="ts">
import { ref } from 'wevu'
import { Md3eButton } from '../md3e'

const saved = ref(false)
</script>

<template>
  <Md3eButton variant="tonal" v-model:selected="saved">
    {{ saved ? 'Saved' : 'Save' }}
  </Md3eButton>
</template>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `filled`, `tonal`, `elevated`, `outlined`, `text` | `filled` |
| `size` | `xs`, `s`, `m`, `l`, `xl` | `s` |
| `shape` | `round`, `square` | `round` |
| `disabled` | Blocks taps and state toggling | `false` |
| `v-model:selected` | Boolean; enables toggle behavior | Regular button |

The `#icon` slot takes a leading icon; the default slot takes the label. → [`docs/ai/components/button.md`](docs/ai/components/button.md)

#### IconButton

<p align="center">
<img src="docs/images/components/icon-button.png" width="400" alt="IconButton close-up" />
</p>

Set `icon` to a Material Symbols name and provide `aria-label` as the action name.

```vue
<Md3eIconButton icon="settings" aria-label="Open settings" @tap="openSettings" />
<Md3eIconButton v-model:selected="saved" icon="bookmark" variant="tonal" aria-label="Save" />
```

`variant` supports `standard`, `filled`, `tonal`, `outlined`; `size` is `xs`–`xl`; selection swaps round and square shapes. → [`docs/ai/components/icon-button.md`](docs/ai/components/icon-button.md)

#### ButtonGroup

<p align="center">
<img src="docs/images/components/button-group.png" width="400" alt="ButtonGroup close-up" />
</p>

Every `Md3eButtonGroupItem` uses a unique `value`.

```vue
<Md3eButtonGroup
  v-model="period"
  variant="connected"
  selection-mode="single"
  disallow-empty-selection
  aria-label="Time range"
>
  <Md3eButtonGroupItem value="day">Day</Md3eButtonGroupItem>
  <Md3eButtonGroupItem value="week">Week</Md3eButtonGroupItem>
  <Md3eButtonGroupItem value="month">Month</Md3eButtonGroupItem>
</Md3eButtonGroup>
```

`variant` defaults to `standard`; `connected` renders equal-width joined segments. `selection-mode` supports `none`, `single`, `multiple`. → [`docs/ai/components/button-group.md`](docs/ai/components/button-group.md)

#### SplitButton

<p align="center">
<img src="docs/images/components/split-button.png" width="400" alt="SplitButton close-up" />
</p>

`@tap` watches the primary button; `#menu` hosts an `Md3eMenu`.

```vue
<Md3eSplitButton v-model="menuOpen" label="Send" icon="send" menu-label="More send options" @tap="send">
  <template #menu>
    <Md3eMenu @action="handleSendOption">
      <Md3eMenuItem value="schedule" label="Schedule" icon="schedule" />
      <Md3eMenuItem value="draft" label="Save draft" icon="draft" />
    </Md3eMenu>
  </template>
</Md3eSplitButton>
```

→ [`docs/ai/components/split-button.md`](docs/ai/components/split-button.md)

#### SegmentedButton

<p align="center">
<img src="docs/images/components/segmented-button.png" width="400" alt="SegmentedButton close-up" />
</p>

Buttons must be placed inside a single-choice or multi-choice row.

```vue
<Md3eSingleChoiceSegmentedButtonRow v-model="range" aria-label="Time range">
  <Md3eSegmentedButton value="day" label="Day" />
  <Md3eSegmentedButton value="week" label="Week" />
  <Md3eSegmentedButton value="month" label="Month" />
</Md3eSingleChoiceSegmentedButtonRow>
```

→ [`docs/ai/components/segmented-button.md`](docs/ai/components/segmented-button.md)

#### Fab / ExtendedFab

<p align="center">
<img src="docs/images/components/fab.png" width="400" alt="Fab close-up" />
</p>

```vue
<Md3eFab icon="add" aria-label="Create file" @tap="createFile" />
<Md3eExtendedFab icon="edit" label="Compose" color="tertiary-container" :is-expanded="expanded" @tap="composeMessage" />
```

`size` supports `baseline`, `medium`, `large`; `color` supports `primary-container`, `secondary-container`, `tertiary-container`, `primary`, `secondary`, `tertiary`. Layout and floating position are controlled by the page. → [`docs/ai/components/fab.md`](docs/ai/components/fab.md)

#### FabMenu

<p align="center">
<img src="docs/images/components/fab-menu.png" width="400" alt="FabMenu close-up" />
</p>

```vue
<Md3eFabMenu v-model="open" :items="actions" aria-label="Create" fixed @select="handleAction" />
```

Each item in `items` carries a unique `key`, a `label`, and optionally `icon` and `disabled`. → [`docs/ai/components/fab-menu.md`](docs/ai/components/fab-menu.md)

### Icons and badges

#### Icon

<p align="center">
<img src="docs/images/components/icon.png" width="400" alt="Icon close-up" />
</p>

Ships with all 4,301 Material Symbols Rounded 2.975 names, available offline.

```vue
<Md3eIcon name="search" :size="24" label="Search" />
```

Inside a button's `#icon` slot, the icon inherits the button's icon size and color by default. → [`docs/ai/components/icon.md`](docs/ai/components/icon.md)

#### Badge / BadgedBox

<p align="center">
<img src="docs/images/components/badged-box.png" width="400" alt="BadgedBox close-up" />
</p>

```vue
<Md3eBadgedBox>
  <Md3eIcon name="inbox" label="Inbox" />
  <template #badge>
    <Md3eBadge :count="1200" label="1200 unread" />
  </template>
</Md3eBadgedBox>
```

`Md3eBadge` renders a dot when both `count` and `text` are omitted; values above `max` (default 999) render as `999+`. → [`docs/ai/components/badged-box.md`](docs/ai/components/badged-box.md)

### Containers and layout

#### Card

<p align="center">
<img src="docs/images/components/card.png" width="400" alt="Card close-up" />
</p>

```vue
<Md3eCard variant="outlined" interactive aria-label="Open travel plan" @action="openPlan">
  <view>Travel plan</view>
  <template #actions>
    <Md3eButton variant="text" @tap="savePlan">Save</Md3eButton>
  </template>
</Md3eCard>
```

→ [`docs/ai/components/card.md`](docs/ai/components/card.md)

#### Divider

<p align="center">
<img src="docs/images/components/divider.png" width="400" alt="Divider close-up" />
</p>

```vue
<Md3eDivider />
<view style="display: flex; align-items: center; gap: 16px; height: 48px;">
  <text>Left</text>
  <Md3eDivider orientation="vertical" />
  <text>Right</text>
</view>
```

`--md3e-divider-thickness` and `--md3e-divider-color` on a container override thickness and color. → [`docs/ai/components/divider.md`](docs/ai/components/divider.md)

#### Carousel

<p align="center">
<img src="docs/images/components/carousel.png" width="400" alt="Carousel close-up" />
</p>

```vue
<Md3eCarousel v-model="current" :items="destinations" layout="hero" aria-label="Destinations">
  <template #item="{ item }">
    <Md3eCarouselItem interactive :aria-label="item.title" @action="openDestination(item)">
      <view>{{ item.title }}</view>
    </Md3eCarouselItem>
  </template>
</Md3eCarousel>
```

`layout` supports `multi-browse`, `hero`, `centered-hero`, `uncontained` and `full-screen`. → [`docs/ai/components/carousel.md`](docs/ai/components/carousel.md)

#### ModalBottomSheet

<p align="center">
<img src="docs/images/components/modal-bottom-sheet.png" width="400" alt="ModalBottomSheet close-up" />
</p>

```vue
<Md3eButton @tap="open = true">Open sheet</Md3eButton>
<Md3eModalBottomSheet v-model="open" aria-label="Share file">
  <Md3eButton variant="text" @tap="open = false">Close</Md3eButton>
</Md3eModalBottomSheet>
```

Close via scrim, drag down or system back; `@dismiss` receives `scrim`, `swipe`, `back` or `handle`. → [`docs/ai/components/modal-bottom-sheet.md`](docs/ai/components/modal-bottom-sheet.md)

#### SideSheet

<p align="center">
<img src="docs/images/components/side-sheet.png" width="400" alt="SideSheet close-up" />
</p>

```vue
<Md3eSideSheet v-model="filtersOpen" variant="modal" headline="Filters" divider>
  <Md3eCheckbox v-model="inStock" label="In stock" />
  <template #actions>
    <Md3eButton @tap="filtersOpen = false">Apply</Md3eButton>
  </template>
</Md3eSideSheet>
```

→ [`docs/ai/components/side-sheet.md`](docs/ai/components/side-sheet.md)

### Selection and input

#### Checkbox

<p align="center">
<img src="docs/images/components/checkbox.png" width="400" alt="Checkbox close-up" />
</p>

```vue
<Md3eCheckbox v-model="accepted" label="Accept terms" :invalid="!accepted" required />
<Md3eCheckbox :model-value="all" :indeterminate="some" label="Select all" @change="toggleAll" />
```

→ [`docs/ai/components/checkbox.md`](docs/ai/components/checkbox.md)

#### Radio / RadioGroup

<p align="center">
<img src="docs/images/components/radio.png" width="400" alt="Radio close-up" />
</p>

```vue
<script setup lang="ts">
import type { RadioValue } from '../md3e'
import { ref } from 'wevu'
import { Md3eRadio, Md3eRadioGroup } from '../md3e'

const channel = ref<RadioValue>('email')
</script>

<template>
  <Md3eRadioGroup v-model="channel" aria-label="Contact channel">
    <Md3eRadio value="email" label="Email" />
    <Md3eRadio value="sms">SMS</Md3eRadio>
    <Md3eRadio value="phone" label="Phone (unavailable)" disabled />
  </Md3eRadioGroup>
</template>
```

→ [`docs/ai/components/radio.md`](docs/ai/components/radio.md)

#### Switch

<p align="center">
<img src="docs/images/components/switch.png" width="400" alt="Switch close-up" />
</p>

```vue
<Md3eSwitch
  v-model="notifications"
  label="Notifications"
  label-position="start"
  checked-icon="check"
  unchecked-icon="close"
/>
```

→ [`docs/ai/components/switch.md`](docs/ai/components/switch.md)

#### Slider

<p align="center">
<img src="docs/images/components/slider.png" width="400" alt="Slider close-up" />
</p>

```vue
<Md3eSlider v-model="volume" aria-label="Volume" />
<Md3eSlider v-model="percentage" :max="100" :step="10" aria-label="Percentage" />
<Md3eSlider v-model="balance" variant="centered" :min="-50" :max="50" aria-label="Balance" />
<Md3eSlider v-model="brightness" orientation="vertical" :length="240" aria-label="Brightness" />
```

| Prop | Purpose | Default |
| --- | --- | --- |
| `min` / `max` / `step` | Range and step; omitting `step` or passing 0 gives continuous dragging | 0 / 1 / 0 |
| `size` | `xs`, `s`, `m`, `l`, `xl` | `xs` |
| `variant` | `standard` or `centered` | `standard` |
| `orientation` | `horizontal` or `vertical` | `horizontal` |

→ [`docs/ai/components/slider.md`](docs/ai/components/slider.md)

#### TextField

<p align="center">
<img src="docs/images/components/text-field.png" width="400" alt="TextField close-up" />
</p>

```vue
<Md3eTextField
  v-model="bio"
  variant="outlined"
  label="Bio"
  supporting-text="Introduce yourself"
  :max-length="120"
  multiline
/>
```

→ [`docs/ai/components/text-field.md`](docs/ai/components/text-field.md)

#### DatePicker

Dates are `YYYY-MM-DD` strings.

```vue
<Md3eDatePicker v-model="date" min-date="2026-01-01" max-date="2027-12-31" />
<Md3eDatePickerDialog v-model="open" v-model:date="confirmedDate" @confirm="onConfirm" />
```

→ [`docs/ai/components/date-picker.md`](docs/ai/components/date-picker.md)

#### TimePicker

Times are 24-hour `HH:mm` strings.

```vue
<Md3eTimePicker v-model="time" />
<Md3eTimeInput v-model="time" :is24-hour="false" />
<Md3eTimePickerDialog v-model="open" v-model:time="confirmedTime" @confirm="onConfirm" />
```

→ [`docs/ai/components/time-picker.md`](docs/ai/components/time-picker.md)

#### Chips

All four chips expose a 32px visible surface with a 48px touch target.

```vue
<Md3eChipSet aria-label="Quick actions">
  <Md3eAssistChip leading-icon="event" @tap="addToCalendar">Add to calendar</Md3eAssistChip>
  <Md3eSuggestionChip variant="elevated" icon="chat" @tap="reply">Reply later</Md3eSuggestionChip>
  <Md3eFilterChip v-model="saved" expressive leading-icon="bookmark">Saved</Md3eFilterChip>
</Md3eChipSet>
```

| Component | Key API |
| --- | --- |
| `Md3eChipSet` | Wraps by default; `single-line` scrolls horizontally |
| `Md3eAssistChip` | `leading-icon`, `trailing-icon`, `disabled`, `@tap` |
| `Md3eSuggestionChip` | `icon`, `variant`, `disabled`, `@tap` |
| `Md3eFilterChip` | `v-model`, `expressive`, `leading-icon`, `@change` |
| `Md3eInputChip` | `value`, `avatar`, `removable`, `@remove(value)` |
| `Md3eInputChipGroup` | `v-model` array, `selection-mode`, `removable`, `@action(value)` |

→ [`docs/ai/components/assist-chip.md`](docs/ai/components/assist-chip.md) · [`docs/ai/components/chips.md`](docs/ai/components/chips.md)

#### Menu

<p align="center">
<img src="docs/images/components/menu.png" width="400" alt="Menu close-up" />
</p>

```vue
<Md3eMenuTrigger v-model="menuOpen" aria-label="File actions">
  <template #trigger>
    <Md3eButton>File actions</Md3eButton>
  </template>
  <Md3eMenu aria-label="File actions" @action="onAction">
    <Md3eMenuSection title="File" divider>
      <Md3eMenuItem value="edit" icon="edit" label="Edit" />
      <Md3eMenuItem value="share" icon="share" label="Share" supporting-text="Send to others" />
    </Md3eMenuSection>
  </Md3eMenu>
</Md3eMenuTrigger>
```

`Md3eMenu` `selection-mode` supports `none`, `single`, `multiple`; `variant` supports `standard`, `vibrant`, `baseline`. → [`docs/ai/components/menu.md`](docs/ai/components/menu.md)

### Feedback

#### AlertDialog

<p align="center">
<img src="docs/images/components/alert-dialog.png" width="400" alt="AlertDialog close-up" />
</p>

```vue
<Md3eAlertDialog v-model="confirmOpen" headline="Delete draft?" icon="delete">
  This cannot be undone.
  <template #dismiss-button>
    <Md3eButton variant="text" @tap="confirmOpen = false">Cancel</Md3eButton>
  </template>
  <template #confirm-button>
    <Md3eButton variant="text" @tap="deleteDraft">Delete</Md3eButton>
  </template>
</Md3eAlertDialog>
```

Button slots are handled by the page and do not close automatically; `@dismiss` receives `scrim` and `back`. → [`docs/ai/components/alert-dialog.md`](docs/ai/components/alert-dialog.md)

#### FullScreenDialog

<p align="center">
<img src="docs/images/components/full-screen-dialog.png" width="400" alt="FullScreenDialog close-up" />
</p>

```vue
<Md3eFullScreenDialog v-model="editorOpen" headline="New event">
  <Md3eTextField v-model="eventTitle" label="Event name" />
  <template #action>
    <Md3eButton variant="text" @tap="saveEvent">Save</Md3eButton>
  </template>
</Md3eFullScreenDialog>
```

Narrow screens use a 56px title bar; set the close button's label via `close-label`; `@dismiss` receives `scrim`, `back`, `close-button`. → [`docs/ai/components/full-screen-dialog.md`](docs/ai/components/full-screen-dialog.md)

> Modal sheets are built on the native WeChat `page-container`. Only one such sheet can be open per page — place a single instance and reuse it.

#### Snackbar

<p align="center">
<img src="docs/images/components/snackbar.png" width="400" alt="Snackbar close-up" />
</p>

```vue
<Md3eSnackbar v-model="showFeedback" message="Email archived" action-label="Undo" @action="undoArchive" />
```

`duration` supports `short` (4s), `long` (10s) and `indefinite`. → [`docs/ai/components/snackbar.md`](docs/ai/components/snackbar.md)

#### Tooltip

<p align="center">
<img src="docs/images/components/tooltip.png" width="400" alt="Tooltip close-up" />
</p>

```vue
<Md3eTooltipTrigger trigger="tap" position="below">
  <template #trigger><Md3eButton>Permissions</Md3eButton></template>
  <Md3eRichTooltip subhead="Manage access" action-label="Request" caret @action="requestAccess">
    Ask an administrator for access before opening shared files.
  </Md3eRichTooltip>
</Md3eTooltipTrigger>
```

Long-press shows by default; `position` supports `above`, `below`, `left`, `right`, `start`, `end`. → [`docs/ai/components/tooltip.md`](docs/ai/components/tooltip.md)

#### LinearProgress / CircularProgress

<p align="center">
<img src="docs/images/components/progress.png" width="400" alt="Progress close-up" />
</p>

`value` is a determinate 0–1 progress; omit it or pass `null` for indeterminate mode.

```vue
<Md3eLinearProgress :value="0.4" aria-label="Download progress" />
<Md3eCircularProgress shape="wavy" aria-label="Syncing" />
```

→ [`docs/ai/components/progress.md`](docs/ai/components/progress.md)

#### LoadingIndicator

<p align="center">
<img src="docs/images/components/loading-indicator.png" width="400" alt="LoadingIndicator close-up" />
</p>

```vue
<Md3eLoadingIndicator aria-label="Loading" />
<Md3eLoadingIndicator contained :progress="0.4" aria-label="Uploading" />
```

→ [`docs/ai/components/loading-indicator.md`](docs/ai/components/loading-indicator.md)

#### PullToRefresh

<p align="center">
<img src="docs/images/components/pull-to-refresh.png" width="400" alt="PullToRefresh close-up" />
</p>

Put the list in the default slot; reset the state in `finally` when the request finishes.

```vue
<Md3ePullToRefresh v-model="refreshing" :height="320" @refresh="reload">
  <view v-for="item in items" :key="item.id">{{ item.title }}</view>
</Md3ePullToRefresh>
```

→ [`docs/ai/components/pull-to-refresh.md`](docs/ai/components/pull-to-refresh.md)

### Navigation

#### Tabs

<p align="center">
<img src="docs/images/components/tabs.png" width="400" alt="Tabs close-up" />
</p>

```vue
<Md3eTabs v-model="currentTab" aria-label="Travel">
  <template #tabs>
    <Md3eTab value="flights" label="Flights" icon="flight" />
    <Md3eTab value="trips" label="Trips" icon="luggage" :badge="3" />
  </template>
  <Md3eTabPanel value="flights"><text>No upcoming flights.</text></Md3eTabPanel>
  <Md3eTabPanel value="trips"><text>Three trips planned.</text></Md3eTabPanel>
</Md3eTabs>
```

→ [`docs/ai/components/tabs.md`](docs/ai/components/tabs.md)

#### TopAppBar

<p align="center">
<img src="docs/images/components/top-app-bar.png" width="400" alt="TopAppBar close-up" />
</p>

```vue
<Md3eTopAppBar variant="large-flexible" title="Inbox" subtitle="8 messages"
  scroll-behavior="exit-until-collapsed" :scroll-top="scrollTop">
  <template #navigation><Md3eIconButton icon="arrow_back" aria-label="Back" @tap="goBack" /></template>
  <template #actions><Md3eIconButton icon="search" aria-label="Search" @tap="openSearch" /></template>
</Md3eTopAppBar>
```

→ [`docs/ai/components/top-app-bar.md`](docs/ai/components/top-app-bar.md)

#### NavigationBar / ShortNavigationBar

<p align="center">
<img src="docs/images/components/navigation-bar.png" width="400" alt="NavigationBar close-up" />
</p>

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../md3e'
import { ref } from 'wevu'
import { Md3eNavigationBar, Md3eShortNavigationBar } from '../md3e'

const destination = ref<NavigationKey>('home')
const destinations: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: 'Home' },
  { key: 'mail', icon: 'mail', label: 'Mail', badge: 12, badgeLabel: '12 unread' },
  { key: 'person', icon: 'person', label: 'Me' },
]
</script>

<template>
  <Md3eShortNavigationBar v-model="destination" :items="destinations" aria-label="Main navigation" />
  <Md3eNavigationBar :items="destinations" default-value="home" :safe-area="false" />
</template>
```

→ [`docs/ai/components/navigation-bar.md`](docs/ai/components/navigation-bar.md)

#### NavigationRail / WideNavigationRail / ModalWideNavigationRail

<p align="center">
<img src="docs/images/components/navigation-rail.png" width="400" alt="NavigationRail close-up" />
</p>

All three reuse the navigation bar's `NavigationDestination[]` and single-value `v-model`.

```vue
<script setup lang="ts">
import type { NavigationDestination, NavigationKey } from '../md3e'
import { ref } from 'wevu'
import { Md3eIconButton, Md3eModalWideNavigationRail, Md3eWideNavigationRail } from '../md3e'

const destination = ref<NavigationKey>('home')
const expanded = ref(false)
const modalExpanded = ref(false)
const destinations: NavigationDestination[] = [
  { key: 'home', icon: 'home', label: 'Home' },
  { key: 'mail', icon: 'mail', label: 'Mail', badge: 12 },
]
</script>

<template>
  <Md3eWideNavigationRail v-model="destination" :items="destinations" :expanded="expanded">
    <template #header>
      <Md3eIconButton icon="menu" aria-label="Toggle rail" @tap="expanded = !expanded" />
    </template>
  </Md3eWideNavigationRail>
  <Md3eModalWideNavigationRail v-model="destination" v-model:expanded="modalExpanded" :items="destinations" close-on-select>
    <template #header>
      <Md3eIconButton icon="menu" aria-label="Toggle navigation menu" @tap="modalExpanded = !modalExpanded" />
    </template>
  </Md3eModalWideNavigationRail>
</template>
```

→ [`docs/ai/components/navigation-rail.md`](docs/ai/components/navigation-rail.md)

## Project structure

```text
md3e-weapp/
├── apps/site/                   # VitePress component website
├── src/
│   ├── app.vue                  # App entry and global styles
│   ├── home/index.vue           # Home page: component gallery, list, bottom navigation
│   ├── md3e/                    # Component library (main package): index.ts is the only export, theme.css holds tokens
│   ├── pages/<family>/          # One demo page per family (subpackage)
│   └── pages/components/        # Components bundled with the demo subpackage and the home gallery
├── scripts/                     # Verification, screenshot, crop and font generation scripts
├── docs/
│   ├── ai/                      # AI documentation: component index, conventions, full per-family APIs
│   ├── images/                  # Screenshots and README artwork
│   └── legacy/README.md         # Pre-rewrite README
├── weapp-vite.config.ts         # Build configuration
└── AGENTS.md                    # AI workflow contract
```

## Development

Recommended practices:

- Pages and components use Vue `<script setup lang="ts">` (compiler macros); configuration is declared through `defineAppJson` / `definePageJson` / `defineComponentJson`.
- `weapp-vite/auto-routes` registers `src/home/` in the main package and demo pages from `src/pages/` in the subpackage.
- Demo pages import components from the `src/md3e` barrel; register new demo pages in the `examples` array of [`src/home/index.vue`](src/home/index.vue).
- Layout, subpackage and router verification demos live in the weapp-vite template repository under `e2e-apps/template-wevu-regression`, not in this repository.

Common commands:

| Command | Purpose |
| --- | --- |
| `pnpm lint` / `pnpm lint:fix` | ESLint |
| `pnpm typecheck` | `vue-tsc` type checking |
| `pnpm stylelint` / `pnpm stylelint:fix` | Style checking |
| `pnpm build` | Production build with main / subpackage sizes |
| `pnpm dev:web` / `pnpm build:web` | Web runtime preview / build (experimental) |
| `node scripts/check-<name>.mjs dist` | Verify component behavior against the build output |
| `node scripts/check-docs.mjs` | Verify documentation coverage and references |
| `node scripts/capture-docs-screenshots.mjs` | Recapture full-page screenshots |
| `node scripts/crop-component-shots.mjs` | Crop component close-ups used by the README |
| `node scripts/compose-showcase.mjs` | Compose the showcase banner from four close-ups |
| `node scripts/generate-readme-icons.mjs` | Regenerate README header, buttons and heading icons |

Component authoring rules, controlled / uncontrolled conventions, platform constraints and known pitfalls are documented in [`docs/ai/CONVENTIONS.md`](docs/ai/CONVENTIONS.md). When changing a component API, update the matching document in [`docs/ai/components/`](docs/ai/components/) in the same commit.

### Component website

The pnpm workspace includes the mini-program at the repository root and the website in `apps/site/`. Run `pnpm install` from the repository root to install dependencies for both projects.

| Command | Purpose |
| --- | --- |
| `pnpm docs:dev` | Start the website development server |
| `pnpm docs:build` | Build the static site into `apps/site/.vitepress/dist/` |
| `pnpm docs:preview` | Serve the built website locally |
| `pnpm docs:sync` | Regenerate component pages, screenshots, and theme data |

The development server and production build both generate website assets from the repository sources. See the [website development guide](apps/site/README.md).

### Web runtime

`pnpm dev:web` and `pnpm build:web` use weapp-vite's experimental Web runtime. It cannot run this repository as-is (import resolution, component registration, icon fonts, sheets); see [`docs/ai/web-runtime.md`](docs/ai/web-runtime.md). All README screenshots come from real renders in WeChat DevTools.

## Documentation

| Document | Content |
| --- | --- |
| [`docs/ai/README.md`](docs/ai/README.md) | Component index: usage, sources and demo pages for 35 families |
| [`docs/ai/components/`](docs/ai/components/) | Full API, behavior and demo-page code per family |
| [`docs/ai/CONVENTIONS.md`](docs/ai/CONVENTIONS.md) | Structure, authoring rules, verification, known pitfalls |
| [`docs/ai/web-runtime.md`](docs/ai/web-runtime.md) | Known Web runtime issues |
| [`docs/legacy/README.md`](docs/legacy/README.md) | Pre-rewrite README (historical reference) |
| [`AGENTS.md`](AGENTS.md) | AI workflow contract |

## Links

- weapp-vite: <https://vite.weapp.dev/>
- wevu: <https://vite.weapp.dev/wevu/>
- Material 3 Expressive: <https://m3.material.io/blog/building-with-m3-expressive>

## Acknowledgments and license

- Design, sizing and motion follow `m3exp-web` (Kyra Labs / AndroidX Compose Material3, Apache-2.0).
- The icon font is a subset of Material Symbols Rounded (Google, Apache-2.0). The Progress and LoadingIndicator vector fonts are generated offline from the reference project's paths; see `src/pages/components/loading-indicator/NOTICE`.
- The header, buttons and heading shapes in this README come from Material 3 Expressive Material Shapes, exported via [starSchedule](https://github.com/lightStarrr/starSchedule) (Apache-2.0) and rendered with this project's theme colors by `node scripts/generate-readme-icons.mjs`.
- This repository's `package.json` declares the MIT license.
