<script setup lang="ts">
// 组件演示页通用布局：标题 + 说明 + 内容区
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <div>
      <h1 class="text-lg font-semibold">{{ title }}</h1>
      <p class="text-muted-foreground text-sm">{{ description }}</p>
    </div>
    <slot />
  </div>
</template>
