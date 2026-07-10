import type { Component } from 'vue'
import {
  ComponentIcon,
  DashboardSquare01Icon,
  FileViewIcon,
  FormIcon,
  HierarchyIcon,
  LeftToRightListBulletIcon,
  Settings01Icon,
  ShieldUserIcon,
  Table01Icon,
  UserIcon,
  UserSettings01Icon,
} from '@hugeicons/core-free-icons'

/** 菜单图标类型 */
export type MenuIcon = Component

/** 三级叶子菜单 */
export interface MenuLeafItem {
  type: 'item'
  title: string
  path: string
  icon?: MenuIcon
}

/** 二级菜单分组（可直接挂页面，也可再挂三级子菜单） */
export interface MenuSubGroupItem {
  type: 'subgroup'
  title: string
  icon?: MenuIcon
  /** 二级直达路径（无三级子菜单时使用） */
  path?: string
  children?: MenuLeafItem[]
}

/** 一级菜单模块 */
export interface MenuModuleItem {
  type: 'module'
  key: string
  title: string
  icon?: MenuIcon
  /** 一级直达页面（如工作台） */
  path?: string
  /** 二/三级子菜单 */
  children?: MenuSubGroupItem[]
}

// 菜单树配置：支持 sidebar / top / mixed 三种布局共用
export const menuConfig: MenuModuleItem[] = [
  {
    type: 'module',
    key: 'dashboard',
    title: '工作台',
    path: '/dashboard',
    icon: DashboardSquare01Icon,
  },
  {
    type: 'module',
    key: 'basic',
    title: '基础组件',
    icon: ComponentIcon,
    children: [
      {
        type: 'subgroup',
        title: '表单组件',
        path: '/basic/form',
        icon: FormIcon,
      },
      {
        type: 'subgroup',
        title: '表格组件',
        path: '/basic/table',
        icon: Table01Icon,
      },
      {
        type: 'subgroup',
        title: '树形组件',
        path: '/basic/tree',
        icon: HierarchyIcon,
      },
      {
        type: 'subgroup',
        title: '列表组件',
        path: '/basic/list',
        icon: LeftToRightListBulletIcon,
      },
      {
        type: 'subgroup',
        title: '详情组件',
        path: '/basic/detail',
        icon: FileViewIcon,
      },
    ],
  },
  {
    type: 'module',
    key: 'system',
    title: '系统管理',
    icon: Settings01Icon,
    children: [
      {
        type: 'subgroup',
        title: '权限管理',
        icon: ShieldUserIcon,
        children: [
          {
            type: 'item',
            title: '用户管理',
            path: '/system/user',
            icon: UserIcon,
          },
          {
            type: 'item',
            title: '角色管理',
            path: '/system/role',
            icon: ShieldUserIcon,
          },
        ],
      },
      {
        type: 'subgroup',
        title: '系统配置',
        icon: UserSettings01Icon,
        children: [
          {
            type: 'item',
            title: '布局设置',
            path: '/settings',
            icon: UserSettings01Icon,
          },
        ],
      },
    ],
  },
]
