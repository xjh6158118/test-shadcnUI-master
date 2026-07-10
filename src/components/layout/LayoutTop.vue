<script setup lang="ts">
// 布局模式：纯顶部菜单
import NavMenuTop from '@/components/layout/NavMenuTop.vue'
import AppRouterView from '@/components/layout/AppRouterView.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import UserActions from '@/components/layout/UserActions.vue'
import LayoutBrand from '@/components/layout/LayoutBrand.vue'
</script>

<template>
  <div
    class="flex min-h-svh flex-col"
    :style="{ '--header-height': 'calc(var(--spacing) * 12)' }"
  >
    <header class="bg-background flex h-(--header-height) shrink-0 items-center gap-4 border-b px-4">
      <LayoutBrand />
      <div class="hidden flex-1 md:flex">
        <NavMenuTop mode="top" />
      </div>
      <UserActions compact />
    </header>

    <SiteHeader :show-sidebar-trigger="false" />
    <main class="flex flex-1 flex-col gap-4 p-4">
      <AppRouterView />
    </main>
  </div>
</template>
