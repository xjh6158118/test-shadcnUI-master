<script setup lang="ts">
// mixed 模式左侧：二级直达或二级分组 + 三级页面
import { RouterLink } from 'vue-router'
import { HugeiconsIcon } from '@hugeicons/vue'
import { useMenuNavigation } from '@/composables/useMenuNavigation'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar'

const { activeSidebarGroups, isPathActive } = useMenuNavigation()
</script>

<template>
  <SidebarGroup>
    <SidebarGroupContent>
      <SidebarMenu>
        <template v-for="subGroup in activeSidebarGroups" :key="subGroup.title">
          <!-- 二级直达页 -->
          <SidebarMenuItem v-if="subGroup.path">
            <SidebarMenuButton
              as-child
              :is-active="isPathActive(subGroup.path)"
            >
              <RouterLink :to="subGroup.path">
                <HugeiconsIcon
                  v-if="subGroup.icon"
                  :icon="subGroup.icon"
                  :size="16"
                />
                <span>{{ subGroup.title }}</span>
              </RouterLink>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <!-- 二级分组 + 三级子页 -->
          <SidebarMenuItem v-else>
            <SidebarMenuButton>
              <HugeiconsIcon
                v-if="subGroup.icon"
                :icon="subGroup.icon"
                :size="16"
              />
              <span>{{ subGroup.title }}</span>
            </SidebarMenuButton>
            <SidebarMenuSub>
              <SidebarMenuSubItem
                v-for="leafItem in subGroup.children"
                :key="leafItem.path"
              >
                <SidebarMenuSubButton
                  as-child
                  :is-active="isPathActive(leafItem.path)"
                >
                  <RouterLink :to="leafItem.path">
                    <HugeiconsIcon
                      v-if="leafItem.icon"
                      :icon="leafItem.icon"
                      :size="16"
                    />
                    <span>{{ leafItem.title }}</span>
                  </RouterLink>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </template>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
