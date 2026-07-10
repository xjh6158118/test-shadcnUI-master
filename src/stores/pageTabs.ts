import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { RouteLocationNormalized } from 'vue-router'
import { navigationRouteConfig } from '@/config/navigation'
import type { PageTabItem } from '@/types/navigation'
import { useSettingsStore } from '@/stores/settings'

/** 解析当前路由的导航配置（meta 优先，其次 config/navigation.ts） */
function resolveRouteNavigation(route: RouteLocationNormalized) {
  const pathConfig = navigationRouteConfig[route.path] ?? {}

  return {
    title: (route.meta.title as string) ?? '未命名',
    keepAlive: route.meta.keepAlive ?? pathConfig.keepAlive ?? true,
    showTab: route.meta.showTab ?? pathConfig.showTab ?? true,
    tabClosable: route.meta.tabClosable ?? pathConfig.tabClosable ?? true,
  }
}

export const usePageTabsStore = defineStore('pageTabs', () => {
  const openedTabs = ref<PageTabItem[]>([])
  const activeRouteName = ref('')

  /** 需要被 keep-alive 缓存的组件名列表 */
  const cachedComponentNames = computed(() => {
    const settingsStore = useSettingsStore()
    if (!settingsStore.enableKeepAlive) {
      return []
    }

    return openedTabs.value
      .filter(tabItem => tabItem.keepAlive)
      .map(tabItem => tabItem.routeName)
  })

  /** 根据路由同步页签（新增或激活） */
  function syncTabFromRoute(route: RouteLocationNormalized) {
    const routeName = route.name as string | undefined
    if (!routeName) {
      return
    }

    const navigationConfig = resolveRouteNavigation(route)
    activeRouteName.value = routeName

    if (!navigationConfig.showTab) {
      return
    }

    const existingTab = openedTabs.value.find(tabItem => tabItem.routeName === routeName)
    if (existingTab) {
      existingTab.path = route.fullPath
      existingTab.title = navigationConfig.title
      existingTab.keepAlive = navigationConfig.keepAlive
      existingTab.closable = navigationConfig.tabClosable
      return
    }

    openedTabs.value.push({
      routeName,
      path: route.fullPath,
      title: navigationConfig.title,
      keepAlive: navigationConfig.keepAlive,
      closable: navigationConfig.tabClosable,
    })
  }

  /** 关闭页签，返回需要跳转的路径（关闭当前激活页签时） */
  function closeTab(routeName: string): string | null {
    const tabIndex = openedTabs.value.findIndex(tabItem => tabItem.routeName === routeName)
    if (tabIndex === -1) {
      return null
    }

    const targetTab = openedTabs.value[tabIndex]
    if (!targetTab.closable) {
      return null
    }

    const isActiveTab = activeRouteName.value === routeName
    openedTabs.value.splice(tabIndex, 1)

    if (!isActiveTab) {
      return null
    }

    const fallbackTab = openedTabs.value[tabIndex] ?? openedTabs.value[tabIndex - 1]
    return fallbackTab?.path ?? '/dashboard'
  }

  /** 初始化首页页签（工作台默认不可关闭） */
  function ensureHomeTab() {
    const hasHomeTab = openedTabs.value.some(tabItem => tabItem.routeName === 'Dashboard')
    if (!hasHomeTab) {
      openedTabs.value.unshift({
        routeName: 'Dashboard',
        path: '/dashboard',
        title: '工作台',
        keepAlive: true,
        closable: false,
      })
    }
  }

  return {
    openedTabs,
    activeRouteName,
    cachedComponentNames,
    syncTabFromRoute,
    closeTab,
    ensureHomeTab,
  }
})
