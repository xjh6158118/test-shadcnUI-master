// 系统设置相关类型
import type { NavigationDisplaySettings } from '@/types/navigation'

/** 菜单布局模式 */
export type MenuLayoutMode =
  | 'sidebar' // 纯左侧菜单
  | 'top' // 纯顶部菜单
  | 'mixed' // 顶部一级 + 左侧二/三级

/** 菜单布局选项（供设置页展示） */
export interface MenuLayoutOption {
  value: MenuLayoutMode
  title: string
  description: string
}

/** 导航展示配置项（供设置页展示） */
export interface NavigationDisplayOption {
  key: keyof NavigationDisplaySettings
  title: string
  description: string
}
