<script setup lang="ts">
// 顶部菜单：top 模式带下拉，mixed 模式仅一级 Tab 切换
import { RouterLink } from 'vue-router'
import { HugeiconsIcon } from '@hugeicons/vue'
import { useMenuNavigation } from '@/composables/useMenuNavigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  /** top：子菜单下拉；mixed：仅一级 Tab，子菜单交给左侧 */
  mode?: 'top' | 'mixed'
}>(), {
  mode: 'top',
})

const {
  menuConfig,
  isPathActive,
  isModuleActive,
  getModuleDefaultPath,
} = useMenuNavigation()
</script>

<template>
  <nav class="flex items-center gap-1">
    <template v-for="moduleItem in menuConfig" :key="moduleItem.key">
      <!-- 一级直达页 -->
      <Button
        v-if="moduleItem.path"
        variant="ghost"
        size="sm"
        as-child
        :class="cn(isPathActive(moduleItem.path) && 'bg-muted font-medium')"
      >
        <RouterLink :to="moduleItem.path" class="flex items-center gap-2">
          <HugeiconsIcon
            v-if="moduleItem.icon"
            :icon="moduleItem.icon"
            :size="16"
          />
          {{ moduleItem.title }}
        </RouterLink>
      </Button>

      <!-- mixed：一级模块仅高亮切换，子菜单在左侧 -->
      <Button
        v-else-if="props.mode === 'mixed'"
        variant="ghost"
        size="sm"
        as-child
        :class="cn(isModuleActive(moduleItem) && 'bg-muted font-medium')"
      >
        <RouterLink
          :to="getModuleDefaultPath(moduleItem) ?? '#'"
          class="flex items-center gap-2"
        >
          <HugeiconsIcon
            v-if="moduleItem.icon"
            :icon="moduleItem.icon"
            :size="16"
          />
          {{ moduleItem.title }}
        </RouterLink>
      </Button>

      <!-- top：一级模块下拉展示全部子页面 -->
      <DropdownMenu v-else>
        <DropdownMenuTrigger as-child>
          <Button
            variant="ghost"
            size="sm"
            :class="cn(isModuleActive(moduleItem) && 'bg-muted font-medium')"
          >
            <HugeiconsIcon
              v-if="moduleItem.icon"
              :icon="moduleItem.icon"
              :size="16"
            />
            {{ moduleItem.title }}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" class="w-52">
          <template
            v-for="(subGroup, subGroupIndex) in moduleItem.children"
            :key="subGroup.title"
          >
            <!-- 二级直达页 -->
            <DropdownMenuItem
              v-if="subGroup.path"
              as-child
            >
              <RouterLink
                :to="subGroup.path"
                class="flex w-full items-center gap-2"
              >
                <HugeiconsIcon
                  v-if="subGroup.icon"
                  :icon="subGroup.icon"
                  :size="16"
                />
                {{ subGroup.title }}
              </RouterLink>
            </DropdownMenuItem>

            <!-- 二级分组 + 三级子页 -->
            <DropdownMenuGroup v-else>
              <DropdownMenuLabel>{{ subGroup.title }}</DropdownMenuLabel>
              <DropdownMenuItem
                v-for="leafItem in subGroup.children"
                :key="leafItem.path"
                as-child
              >
                <RouterLink
                  :to="leafItem.path"
                  class="flex w-full items-center gap-2"
                >
                  <HugeiconsIcon
                    v-if="leafItem.icon"
                    :icon="leafItem.icon"
                    :size="16"
                  />
                  {{ leafItem.title }}
                </RouterLink>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator
              v-if="subGroupIndex < (moduleItem.children?.length ?? 0) - 1"
            />
          </template>
        </DropdownMenuContent>
      </DropdownMenu>
    </template>
  </nav>
</template>
