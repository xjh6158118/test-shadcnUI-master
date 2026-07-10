<script setup lang="ts">
// 路由出口：根据设置决定是否启用 keep-alive 缓存
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { usePageTabsStore } from '@/stores/pageTabs'
import { useSettingsStore } from '@/stores/settings'

const settingsStore = useSettingsStore()
const pageTabsStore = usePageTabsStore()
const { enableKeepAlive } = storeToRefs(settingsStore)
const { cachedComponentNames } = storeToRefs(pageTabsStore)

/** keep-alive 白名单：仅缓存已打开且标记 keepAlive 的页面 */
const keepAliveIncludeList = computed(() => cachedComponentNames.value)
</script>

<template>
  <RouterView v-slot="{ Component, route }">
    <KeepAlive
      v-if="enableKeepAlive"
      :include="keepAliveIncludeList"
    >
      <component
        :is="Component"
        :key="route.name as string"
      />
    </KeepAlive>
    <component
      :is="Component"
      v-else
      :key="route.fullPath"
    />
  </RouterView>
</template>
