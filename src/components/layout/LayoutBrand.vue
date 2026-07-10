<script setup lang="ts">
// 布局品牌区：Logo + 系统名称
import { RouterLink } from 'vue-router'

defineProps<{
  compact?: boolean
}>()
</script>

<template>
  <RouterLink
    to="/dashboard"
    class="flex items-center gap-2"
    :class="compact ? 'px-1' : ''"
  >
    <div class="bg-primary text-primary-foreground flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg">
      <span class="text-sm font-semibold">管</span>
    </div>
    <div v-if="!compact" class="grid text-left text-sm leading-tight">
      <span class="truncate font-medium">中后台系统</span>
      <span class="truncate text-xs text-muted-foreground">Admin Console</span>
    </div>
  </RouterLink>
</template>
