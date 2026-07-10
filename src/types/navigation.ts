// 导航相关类型：面包屑、页签、页面缓存

/** 面包屑节点 */
export interface BreadcrumbTrailItem {
  title: string
  /** 可点击跳转的路径，最后一级通常不设 */
  path?: string
}

/** 已打开的页签项 */
export interface PageTabItem {
  routeName: string
  path: string
  title: string
  /** 该页签是否参与 keep-alive 缓存 */
  keepAlive: boolean
  /** 页签是否允许关闭 */
  closable: boolean
}

/** 单条路由的导航行为配置（可在 config/navigation.ts 或路由 meta 中设置） */
export interface RouteNavigationConfig {
  /** 面包屑文案，不填则从菜单树自动解析 */
  breadcrumb?: string[]
  /** 是否缓存该页面（需全局 enableKeepAlive 开启） */
  keepAlive?: boolean
  /** 是否出现在页签栏 */
  showTab?: boolean
  /** 页签是否可关闭 */
  tabClosable?: boolean
}

/** 全局导航展示配置 */
export interface NavigationDisplaySettings {
  /** 是否显示面包屑 */
  showBreadcrumb: boolean
  /** 是否显示页签栏 */
  showPageTabs: boolean
  /** 是否开启 keep-alive 页面缓存 */
  enableKeepAlive: boolean
}
