import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { menuConfig } from '@/config/menu'
import type { MenuLeafItem, MenuModuleItem, MenuSubGroupItem } from '@/config/menu'

/** 菜单导航逻辑：解析当前路由对应的一级/二/三级菜单 */
export function useMenuNavigation() {
  const currentRoute = useRoute()

  /** 判断路径是否激活 */
  function isPathActive(path: string) {
    return currentRoute.path === path
  }

  /** 收集二级分组下的路径 */
  function collectSubGroupPaths(subGroup: MenuSubGroupItem): string[] {
    if (subGroup.path) {
      return [subGroup.path]
    }
    return (subGroup.children ?? []).map(leafItem => leafItem.path)
  }

  /** 收集模块下所有叶子路径 */
  function collectLeafPaths(moduleItem: MenuModuleItem): string[] {
    if (moduleItem.path) {
      return [moduleItem.path]
    }

    return (moduleItem.children ?? []).flatMap(subGroup => collectSubGroupPaths(subGroup))
  }

  /** 根据路径查找所属一级模块 */
  function findModuleByPath(path: string): MenuModuleItem | undefined {
    return menuConfig.find((moduleItem) => {
      return collectLeafPaths(moduleItem).includes(path)
    })
  }

  /** 当前激活的一级模块 key */
  const activeModuleKey = computed(() => {
    const matchedModule = findModuleByPath(currentRoute.path)
    return matchedModule?.key ?? menuConfig[0]?.key ?? ''
  })

  /** 当前激活的一级模块 */
  const activeModule = computed(() => {
    return menuConfig.find(moduleItem => moduleItem.key === activeModuleKey.value)
  })

  /** mixed 模式左侧应展示的二/三级菜单 */
  const activeSidebarGroups = computed<MenuSubGroupItem[]>(() => {
    return activeModule.value?.children ?? []
  })

  /** 模块是否包含当前路由 */
  function isModuleActive(moduleItem: MenuModuleItem) {
    if (moduleItem.path) {
      return isPathActive(moduleItem.path)
    }
    return collectLeafPaths(moduleItem).some(path => isPathActive(path))
  }

  /** 获取模块默认跳转路径（无直达页时取第一个可访问路径） */
  function getModuleDefaultPath(moduleItem: MenuModuleItem): string | undefined {
    if (moduleItem.path) {
      return moduleItem.path
    }

    const firstSubGroup = moduleItem.children?.[0]
    if (!firstSubGroup) {
      return undefined
    }

    if (firstSubGroup.path) {
      return firstSubGroup.path
    }

    return firstSubGroup.children?.[0]?.path
  }

  /** 展平模块下所有可导航项（top 模式用） */
  function flattenModuleLeaves(moduleItem: MenuModuleItem): MenuLeafItem[] {
    if (moduleItem.path) {
      return [{
        type: 'item',
        title: moduleItem.title,
        path: moduleItem.path,
        icon: moduleItem.icon,
      }]
    }

    return (moduleItem.children ?? []).flatMap((subGroup) => {
      if (subGroup.path) {
        return [{
          type: 'item' as const,
          title: subGroup.title,
          path: subGroup.path,
          icon: subGroup.icon,
        }]
      }
      return subGroup.children ?? []
    })
  }

  return {
    menuConfig,
    activeModuleKey,
    activeModule,
    activeSidebarGroups,
    isPathActive,
    isModuleActive,
    getModuleDefaultPath,
    flattenModuleLeaves,
    findModuleByPath,
  }
}
