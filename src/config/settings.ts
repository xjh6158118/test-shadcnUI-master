import type { MenuLayoutOption, NavigationDisplayOption } from '@/types/settings'

// 菜单布局模式选项，设置页直接引用
export const menuLayoutOptions: MenuLayoutOption[] = [
  {
    value: 'sidebar',
    title: '左侧菜单',
    description: '所有菜单在左侧展示，支持二/三级折叠',
  },
  {
    value: 'top',
    title: '顶部菜单',
    description: '所有菜单在顶部横向展示，子菜单以下拉方式展开',
  },
  {
    value: 'mixed',
    title: '顶部 + 左侧',
    description: '一级菜单在顶部，二/三级菜单在左侧展示',
  },
]

// 导航展示配置项，设置页直接引用
export const navigationDisplayOptions: NavigationDisplayOption[] = [
  {
    key: 'showBreadcrumb',
    title: '显示面包屑',
    description: '顶栏展示当前页面的层级路径，可在 config/navigation.ts 按路由配置',
  },
  {
    key: 'showPageTabs',
    title: '显示页签栏',
    description: '记录已打开页面，支持点击切换；页签行为可在路由 meta 或 config/navigation.ts 配置',
  },
  {
    key: 'enableKeepAlive',
    title: '开启页面缓存',
    description: '切换页签时保留页面状态；单页是否缓存由路由 keepAlive 配置决定',
  },
]
