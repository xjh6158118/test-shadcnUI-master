import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { navigationDisplayDefaults } from '@/config/navigation'
import type { MenuLayoutMode } from '@/types/settings'
import type { NavigationDisplaySettings } from '@/types/navigation'

const MENU_LAYOUT_STORAGE_KEY = 'admin_menu_layout_mode'
const NAVIGATION_DISPLAY_STORAGE_KEY = 'admin_navigation_display_settings'

/** 从本地存储读取菜单布局模式 */
function readMenuLayoutMode(): MenuLayoutMode {
  const storedValue = localStorage.getItem(MENU_LAYOUT_STORAGE_KEY)
  if (storedValue === 'sidebar' || storedValue === 'top' || storedValue === 'mixed') {
    return storedValue
  }
  return 'sidebar'
}

/** 从本地存储读取导航展示配置 */
function readNavigationDisplaySettings(): NavigationDisplaySettings {
  const storedValue = localStorage.getItem(NAVIGATION_DISPLAY_STORAGE_KEY)
  if (!storedValue) {
    return { ...navigationDisplayDefaults }
  }

  try {
    const parsedSettings = JSON.parse(storedValue) as Partial<NavigationDisplaySettings>
    return {
      showBreadcrumb: parsedSettings.showBreadcrumb ?? navigationDisplayDefaults.showBreadcrumb,
      showPageTabs: parsedSettings.showPageTabs ?? navigationDisplayDefaults.showPageTabs,
      enableKeepAlive: parsedSettings.enableKeepAlive ?? navigationDisplayDefaults.enableKeepAlive,
    }
  }
  catch {
    return { ...navigationDisplayDefaults }
  }
}

export const useSettingsStore = defineStore('settings', () => {
  const menuLayoutMode = ref<MenuLayoutMode>(readMenuLayoutMode())
  const showBreadcrumb = ref(readNavigationDisplaySettings().showBreadcrumb)
  const showPageTabs = ref(readNavigationDisplaySettings().showPageTabs)
  const enableKeepAlive = ref(readNavigationDisplaySettings().enableKeepAlive)

  /** 切换菜单布局模式 */
  function setMenuLayoutMode(layoutMode: MenuLayoutMode) {
    menuLayoutMode.value = layoutMode
  }

  /** 切换导航展示配置 */
  function setNavigationDisplaySetting<Key extends keyof NavigationDisplaySettings>(
    settingKey: Key,
    settingValue: NavigationDisplaySettings[Key],
  ) {
    if (settingKey === 'showBreadcrumb') {
      showBreadcrumb.value = settingValue as boolean
    }
    else if (settingKey === 'showPageTabs') {
      showPageTabs.value = settingValue as boolean
    }
    else if (settingKey === 'enableKeepAlive') {
      enableKeepAlive.value = settingValue as boolean
    }
  }

  // 布局模式变更时自动持久化
  watch(menuLayoutMode, (layoutMode) => {
    localStorage.setItem(MENU_LAYOUT_STORAGE_KEY, layoutMode)
  })

  // 导航展示配置变更时自动持久化
  watch([showBreadcrumb, showPageTabs, enableKeepAlive], ([breadcrumbVisible, pageTabsVisible, keepAliveEnabled]) => {
    const navigationSettings: NavigationDisplaySettings = {
      showBreadcrumb: breadcrumbVisible,
      showPageTabs: pageTabsVisible,
      enableKeepAlive: keepAliveEnabled,
    }
    localStorage.setItem(NAVIGATION_DISPLAY_STORAGE_KEY, JSON.stringify(navigationSettings))
  })

  return {
    menuLayoutMode,
    showBreadcrumb,
    showPageTabs,
    enableKeepAlive,
    setMenuLayoutMode,
    setNavigationDisplaySetting,
  }
})
