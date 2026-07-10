<script setup lang="ts">
// 工作台首页：统计卡片占位，后续可接真实数据
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const statCards = [
  { title: '用户总数', value: '128', description: '较上周 +12%' },
  { title: '今日访问', value: '1,024', description: '较昨日 +8%' },
  { title: '待处理', value: '6', description: '需要跟进的事项' },
  { title: '系统消息', value: '3', description: '未读通知' },
]
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <div>
      <h1 class="text-lg font-semibold">工作台</h1>
      <p class="text-muted-foreground text-sm">欢迎使用中后台系统</p>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Card v-for="statCard in statCards" :key="statCard.title">
        <CardHeader class="pb-2">
          <CardDescription>{{ statCard.title }}</CardDescription>
          <CardTitle class="text-2xl">{{ statCard.value }}</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-muted-foreground text-xs">{{ statCard.description }}</p>
        </CardContent>
      </Card>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>快速开始</CardTitle>
        <CardDescription>左侧菜单可进入用户管理等模块</CardDescription>
      </CardHeader>
      <CardContent>
        <p class="text-muted-foreground text-sm">
          当前为 mock 数据模式，后端接口就绪后只需修改 <code class="text-foreground">src/api/</code> 层。
        </p>
      </CardContent>
    </Card>
  </div>
</template>
