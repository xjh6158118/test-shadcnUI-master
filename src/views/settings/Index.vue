<script setup lang="ts">
// 布局设置页：统一配置菜单模式
import { storeToRefs } from 'pinia'
import { menuLayoutOptions } from '@/config/settings'
import { useSettingsStore } from '@/stores/settings'
import type { MenuLayoutMode } from '@/types/settings'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const settingsStore = useSettingsStore()
const { menuLayoutMode } = storeToRefs(settingsStore)

/** 切换菜单布局模式 */
function handleSelectLayout(layoutMode: MenuLayoutMode) {
  settingsStore.setMenuLayoutMode(layoutMode)
}
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <div>
      <h1 class="text-lg font-semibold">布局设置</h1>
      <p class="text-muted-foreground text-sm">选择菜单展示模式，切换后立即生效并自动保存</p>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>菜单模式</CardTitle>
        <CardDescription>支持左侧、顶部、顶部一级 + 左侧二/三级三种布局</CardDescription>
      </CardHeader>
      <CardContent class="grid gap-4 md:grid-cols-3">
        <button
          v-for="layoutOption in menuLayoutOptions"
          :key="layoutOption.value"
          type="button"
          class="hover:border-primary flex flex-col gap-3 rounded-lg border p-4 text-left transition-colors"
          :class="cn(
            menuLayoutMode === layoutOption.value && 'border-primary bg-muted/40',
          )"
          @click="handleSelectLayout(layoutOption.value)"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-medium">{{ layoutOption.title }}</span>
            <Badge v-if="menuLayoutMode === layoutOption.value">
              当前
            </Badge>
          </div>
          <p class="text-muted-foreground text-sm">
            {{ layoutOption.description }}
          </p>

          <!-- 简易示意图 -->
          <div class="bg-muted/50 flex h-20 overflow-hidden rounded-md border">
            <template v-if="layoutOption.value === 'sidebar'">
              <div class="bg-sidebar w-1/4 border-r" />
              <div class="flex-1 p-2">
                <div class="bg-background mb-1 h-2 w-2/3 rounded" />
                <div class="bg-background h-8 rounded" />
              </div>
            </template>
            <template v-else-if="layoutOption.value === 'top'">
              <div class="flex flex-1 flex-col">
                <div class="bg-sidebar h-1/4 border-b" />
                <div class="flex-1 p-2">
                  <div class="bg-background h-8 rounded" />
                </div>
              </div>
            </template>
            <template v-else>
              <div class="flex flex-1 flex-col">
                <div class="bg-sidebar h-1/4 border-b" />
                <div class="flex flex-1">
                  <div class="bg-sidebar/80 w-1/4 border-r" />
                  <div class="flex-1 p-2">
                    <div class="bg-background h-8 rounded" />
                  </div>
                </div>
              </div>
            </template>
          </div>
        </button>
      </CardContent>
    </Card>
  </div>
</template>
