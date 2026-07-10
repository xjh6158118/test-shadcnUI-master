<script setup lang="ts">
// 布局模式：顶部一级 Tab + 左侧二/三级（静态侧栏，避免 fixed 遮挡顶栏）
import { computed } from 'vue'
import NavMenuMixedSidebar from '@/components/layout/NavMenuMixedSidebar.vue'
import NavMenuTop from '@/components/layout/NavMenuTop.vue'
import AppRouterView from '@/components/layout/AppRouterView.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import UserActions from '@/components/layout/UserActions.vue'
import LayoutBrand from '@/components/layout/LayoutBrand.vue'
import { useMenuNavigation } from '@/composables/useMenuNavigation'
import { Separator } from '@/components/ui/separator'
import { SidebarProvider } from '@/components/ui/sidebar'

const { activeSidebarGroups } = useMenuNavigation()

const hasSidebar = computed(() => activeSidebarGroups.value.length > 0)
</script>

<template>
  <div class="flex min-h-svh flex-col">
    <!-- 顶栏固定在最上层，不被侧栏遮挡 -->
    <header class="bg-background relative z-20 flex h-14 shrink-0 items-center gap-6 border-b px-4">
      <LayoutBrand />
      <Separator
        orientation="vertical"
        class="hidden h-5 lg:block"
      />
      <div class="hidden flex-1 lg:flex">
        <NavMenuTop mode="mixed" />
      </div>
      <div class="flex-1 lg:hidden" />
      <UserActions compact />
    </header>

    <!-- SidebarProvider 仅提供上下文，侧栏用静态 aside 避免 fixed 遮挡顶栏 -->
    <SidebarProvider
      class="flex min-h-0 flex-1"
      :style="{ '--header-height': 'calc(var(--spacing) * 12)' }"
    >
      <aside
        v-if="hasSidebar"
        class="bg-sidebar text-sidebar-foreground w-56 shrink-0 overflow-y-auto border-r py-3"
      >
        <NavMenuMixedSidebar />
      </aside>

      <div class="bg-background flex min-w-0 flex-1 flex-col">
        <SiteHeader :show-sidebar-trigger="false" />

        <main class="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
          <AppRouterView />
        </main>
      </div>
    </SidebarProvider>
  </div>
</template>
