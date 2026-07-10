<script setup lang="ts">
// 后台主布局：根据 settings 切换 sidebar / top / mixed
import { storeToRefs } from 'pinia'
import LayoutMixed from '@/components/layout/LayoutMixed.vue'
import LayoutSidebar from '@/components/layout/LayoutSidebar.vue'
import LayoutTop from '@/components/layout/LayoutTop.vue'
import { useSettingsStore } from '@/stores/settings'

const settingsStore = useSettingsStore()
const { menuLayoutMode } = storeToRefs(settingsStore)
</script>

<template>
  <LayoutSidebar v-if="menuLayoutMode === 'sidebar'" />
  <LayoutTop v-else-if="menuLayoutMode === 'top'" />
  <LayoutMixed v-else />
</template>
