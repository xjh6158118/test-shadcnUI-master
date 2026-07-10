import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { menuConfig } from '@/config/menu'
import { navigationRouteConfig } from '@/config/navigation'
import type { BreadcrumbTrailItem } from '@/types/navigation'

/** 从菜单树按路径解析面包屑 */
function resolveBreadcrumbFromMenu(path: string): BreadcrumbTrailItem[] {
  for (const moduleItem of menuConfig) {
    if (moduleItem.path === path) {
      return [{ title: moduleItem.title, path: moduleItem.path }]
    }

    if (!moduleItem.children) {
      continue
    }

    for (const subgroupItem of moduleItem.children) {
      if (subgroupItem.path === path) {
        return [
          { title: moduleItem.title },
          { title: subgroupItem.title, path: subgroupItem.path },
        ]
      }

      if (!subgroupItem.children) {
        continue
      }

      for (const leafItem of subgroupItem.children) {
        if (leafItem.path === path) {
          return [
            { title: moduleItem.title },
            { title: subgroupItem.title },
            { title: leafItem.title, path: leafItem.path },
          ]
        }
      }
    }
  }

  return []
}

/** 获取当前页面包屑（meta > config > 菜单树） */
export function useBreadcrumb() {
  const currentRoute = useRoute()

  const breadcrumbTrail = computed<BreadcrumbTrailItem[]>(() => {
    const pathConfig = navigationRouteConfig[currentRoute.path]
    const metaBreadcrumb = currentRoute.meta.breadcrumb as string[] | undefined
    const configBreadcrumb = pathConfig?.breadcrumb

    const titleList = metaBreadcrumb ?? configBreadcrumb
    if (titleList?.length) {
      return titleList.map((title, titleIndex) => ({
        title,
        path: titleIndex === titleList.length - 1 ? currentRoute.path : undefined,
      }))
    }

    const menuTrail = resolveBreadcrumbFromMenu(currentRoute.path)
    if (menuTrail.length > 0) {
      return menuTrail
    }

    return [{
      title: (currentRoute.meta.title as string) ?? '工作台',
      path: currentRoute.path,
    }]
  })

  return {
    breadcrumbTrail,
  }
}
