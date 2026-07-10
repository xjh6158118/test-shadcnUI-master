<script setup lang="ts">
// 左侧全量菜单：sidebar 模式，展示一级 + 二/三级
import { RouterLink } from 'vue-router'
import { HugeiconsIcon } from '@hugeicons/vue'
import { useMenuNavigation } from '@/composables/useMenuNavigation'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar'

const { menuConfig, isPathActive } = useMenuNavigation()
</script>

<template>
  <SidebarGroup>
    <SidebarGroupLabel>导航菜单</SidebarGroupLabel>
    <SidebarGroupContent>
      <SidebarMenu>
        <template v-for="moduleItem in menuConfig" :key="moduleItem.key">
          <!-- 一级直达页 -->
          <SidebarMenuItem v-if="moduleItem.path">
            <SidebarMenuButton
              as-child
              :is-active="isPathActive(moduleItem.path)"
              :tooltip="moduleItem.title"
            >
              <RouterLink :to="moduleItem.path">
                <HugeiconsIcon
                  v-if="moduleItem.icon"
                  :icon="moduleItem.icon"
                  :size="16"
                />
                <span>{{ moduleItem.title }}</span>
              </RouterLink>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <!-- 一级模块 + 二/三级 -->
          <SidebarMenuItem v-else>
            <SidebarMenuButton :tooltip="moduleItem.title">
              <HugeiconsIcon
                v-if="moduleItem.icon"
                :icon="moduleItem.icon"
                :size="16"
              />
              <span>{{ moduleItem.title }}</span>
            </SidebarMenuButton>
            <SidebarMenuSub>
              <template
                v-for="subGroup in moduleItem.children"
                :key="`${moduleItem.key}-${subGroup.title}`"
              >
                <!-- 二级直达页 -->
                <SidebarMenuSubItem v-if="subGroup.path">
                  <SidebarMenuSubButton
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
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>

                <!-- 二级分组 + 三级子页 -->
                <SidebarMenuSubItem v-else>
                  <SidebarMenuSubButton class="pointer-events-none font-medium">
                    <HugeiconsIcon
                      v-if="subGroup.icon"
                      :icon="subGroup.icon"
                      :size="16"
                    />
                    <span>{{ subGroup.title }}</span>
                  </SidebarMenuSubButton>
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
                </SidebarMenuSubItem>
              </template>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </template>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
