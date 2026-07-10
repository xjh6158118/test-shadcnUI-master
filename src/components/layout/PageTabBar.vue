<script setup lang="ts">
// 页签栏：展示已打开页面，支持切换与关闭
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { usePageTabsStore } from '@/stores/pageTabs'
import { cn } from '@/lib/utils'

const router = useRouter()
const pageTabsStore = usePageTabsStore()
const { openedTabs, activeRouteName } = storeToRefs(pageTabsStore)

/** 切换到指定页签 */
function handleSwitchTab(routeName: string, tabPath: string) {
  if (activeRouteName.value === routeName) {
    return
  }
  router.push(tabPath)
}

/** 关闭页签并处理路由跳转 */
function handleCloseTab(routeName: string) {
  const nextPath = pageTabsStore.closeTab(routeName)
  if (nextPath) {
    router.push(nextPath)
  }
}
</script>

<template>
  <div class="flex min-w-0 items-center gap-1 overflow-x-auto py-1">
    <button
      v-for="tabItem in openedTabs"
      :key="tabItem.routeName"
      type="button"
      class="hover:bg-muted flex shrink-0 items-center gap-1 rounded-md border px-2.5 py-1 text-sm transition-colors"
      :class="cn(
        activeRouteName === tabItem.routeName
          ? 'border-primary bg-muted text-foreground'
          : 'text-muted-foreground border-transparent',
      )"
      @click="handleSwitchTab(tabItem.routeName, tabItem.path)"
    >
      <span>{{ tabItem.title }}</span>
      <span
        v-if="tabItem.closable"
        class="hover:bg-background hover:text-foreground flex size-4 items-center justify-center rounded-sm"
        @click.stop="handleCloseTab(tabItem.routeName)"
      >
        ×
      </span>
    </button>
  </div>
</template>
