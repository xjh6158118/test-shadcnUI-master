<script setup lang="ts">
// 详情组件演示：描述列表 + 分区卡片布局
import ComponentDemoPage from '@/components/business/ComponentDemoPage.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

/** 详情字段项 */
interface DetailFieldItem {
  label: string
  value: string
}

/** 基本信息字段 */
const basicFields: DetailFieldItem[] = [
  { label: '用户姓名', value: '张三' },
  { label: '手机号码', value: '13800138001' },
  { label: '所属部门', value: '研发部' },
  { label: '账号状态', value: '启用' },
]

/** 扩展信息字段 */
const extraFields: DetailFieldItem[] = [
  { label: '创建时间', value: '2025-01-10 09:00:00' },
  { label: '最后登录', value: '2026-06-08 14:30:00' },
  { label: '备注', value: '系统管理员账号' },
]
</script>

<template>
  <ComponentDemoPage
    title="详情组件"
    description="演示中后台详情页常用布局：顶部摘要 + 分区字段展示 + 操作按钮"
  >
    <Card>
      <CardHeader>
        <div class="flex items-start justify-between gap-4">
          <div class="flex flex-col gap-2">
            <CardTitle>用户详情</CardTitle>
            <CardDescription>查看用户完整信息</CardDescription>
          </div>
          <div class="flex gap-2">
            <Button variant="outline" size="sm">
              编辑
            </Button>
            <Button variant="destructive" size="sm">
              删除
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent class="flex flex-col gap-6">
        <div class="flex items-center gap-2">
          <span class="text-sm font-medium">当前状态</span>
          <Badge>启用</Badge>
        </div>

        <Separator />

        <div class="flex flex-col gap-4">
          <h3 class="text-sm font-medium">
            基本信息
          </h3>
          <dl class="grid gap-4 sm:grid-cols-2">
            <div
              v-for="fieldItem in basicFields"
              :key="fieldItem.label"
              class="flex flex-col gap-1"
            >
              <dt class="text-muted-foreground text-xs">
                {{ fieldItem.label }}
              </dt>
              <dd class="text-sm font-medium">
                {{ fieldItem.value }}
              </dd>
            </div>
          </dl>
        </div>

        <Separator />

        <div class="flex flex-col gap-4">
          <h3 class="text-sm font-medium">
            扩展信息
          </h3>
          <dl class="grid gap-4 sm:grid-cols-2">
            <div
              v-for="fieldItem in extraFields"
              :key="fieldItem.label"
              class="flex flex-col gap-1"
            >
              <dt class="text-muted-foreground text-xs">
                {{ fieldItem.label }}
              </dt>
              <dd class="text-sm">
                {{ fieldItem.value }}
              </dd>
            </div>
          </dl>
        </div>
      </CardContent>
    </Card>
  </ComponentDemoPage>
</template>
