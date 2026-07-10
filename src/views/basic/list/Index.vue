<script setup lang="ts">
// 列表组件演示：带头像、描述、状态标签的操作列表
import { HugeiconsIcon } from '@hugeicons/vue'
import { Mail01Icon, UserIcon } from '@hugeicons/core-free-icons'
import ComponentDemoPage from '@/components/business/ComponentDemoPage.vue'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

/** 列表项数据 */
interface ListItemData {
  id: number
  name: string
  email: string
  role: string
  status: 'online' | 'offline'
}

const listItems: ListItemData[] = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: 'online' },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑者', status: 'offline' },
  { id: 3, name: '王五', email: 'wangwu@example.com', role: '访客', status: 'online' },
]
</script>

<template>
  <ComponentDemoPage
    title="列表组件"
    description="演示中后台常见列表：头像、主副标题、状态、分隔线、操作按钮"
  >
    <Card>
      <CardHeader>
        <CardTitle>成员列表</CardTitle>
        <CardDescription>适用于通知列表、任务列表、联系人列表等场景</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-0 p-0">
        <template v-for="(listItem, listIndex) in listItems" :key="listItem.id">
          <div class="flex items-center gap-4 px-6 py-4">
            <Avatar class="size-10">
              <AvatarFallback>{{ listItem.name.slice(0, 1) }}</AvatarFallback>
            </Avatar>
            <div class="flex min-w-0 flex-1 flex-col gap-1">
              <div class="flex items-center gap-2">
                <span class="truncate font-medium">{{ listItem.name }}</span>
                <Badge :variant="listItem.status === 'online' ? 'default' : 'secondary'">
                  {{ listItem.status === 'online' ? '在线' : '离线' }}
                </Badge>
              </div>
              <div class="text-muted-foreground flex items-center gap-1 text-xs">
                <HugeiconsIcon :icon="Mail01Icon" :size="12" />
                <span class="truncate">{{ listItem.email }}</span>
              </div>
              <div class="text-muted-foreground flex items-center gap-1 text-xs">
                <HugeiconsIcon :icon="UserIcon" :size="12" />
                <span>{{ listItem.role }}</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              查看
            </Button>
          </div>
          <Separator v-if="listIndex < listItems.length - 1" />
        </template>
      </CardContent>
    </Card>
  </ComponentDemoPage>
</template>
