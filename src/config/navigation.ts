import type { NavigationDisplaySettings, RouteNavigationConfig } from '@/types/navigation'

/** 全局导航展示默认值 */
export const navigationDisplayDefaults: NavigationDisplaySettings = {
  showBreadcrumb: true,
  showPageTabs: true,
  enableKeepAlive: true,
}

/**
 * 按路由路径覆盖导航行为（路由 meta 优先级更高）
 * 用于统一配置面包屑、页签、缓存策略
 */
export const navigationRouteConfig: Record<string, RouteNavigationConfig> = {
  '/dashboard': {
    tabClosable: false,
    keepAlive: true,
  },
  '/settings': {
    keepAlive: false,
    breadcrumb: ['系统管理', '系统配置', '布局设置'],
  },
  '/system/user': {
    keepAlive: true,
  },
  '/system/role': {
    keepAlive: true,
  },
}
