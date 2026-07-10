<script setup lang="ts">
// 布局模式：纯左侧菜单
import NavMenuSidebar from '@/components/layout/NavMenuSidebar.vue'
import AppRouterView from '@/components/layout/AppRouterView.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import UserActions from '@/components/layout/UserActions.vue'
import LayoutBrand from '@/components/layout/LayoutBrand.vue'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
} from '@/components/ui/sidebar'
</script>

<template>
  <SidebarProvider
    :style="{
      '--sidebar-width': 'calc(var(--spacing) * 56)',
      '--header-height': 'calc(var(--spacing) * 12)',
    }"
  >
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <div class="px-2 py-1">
              <LayoutBrand />
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMenuSidebar />
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <UserActions />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>

    <SidebarInset>
      <SiteHeader show-sidebar-trigger />
      <main class="flex flex-1 flex-col gap-4 p-4 pt-0">
        <AppRouterView />
      </main>
    </SidebarInset>
  </SidebarProvider>
</template>
