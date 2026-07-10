<script setup lang="ts">
// 表格组件演示：基础表格 + 状态标签 + 操作列
import ComponentDemoPage from '@/components/business/ComponentDemoPage.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

/** 演示用表格数据 */
const tableRows = [
  { id: 1, name: '张三', department: '研发部', status: 'active' as const },
  { id: 2, name: '李四', department: '产品部', status: 'active' as const },
  { id: 3, name: '王五', department: '运营部', status: 'disabled' as const },
]
</script>

<template>
  <ComponentDemoPage
    title="表格组件"
    description="演示 Table 基础用法：表头、数据行、状态 Badge、操作按钮"
  >
    <Card>
      <CardHeader>
        <CardTitle>员工列表</CardTitle>
        <CardDescription>中后台常见数据表格布局</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>姓名</TableHead>
                <TableHead>部门</TableHead>
                <TableHead>状态</TableHead>
                <TableHead class="text-right">
                  操作
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="tableRow in tableRows" :key="tableRow.id">
                <TableCell class="font-medium">
                  {{ tableRow.name }}
                </TableCell>
                <TableCell>{{ tableRow.department }}</TableCell>
                <TableCell>
                  <Badge :variant="tableRow.status === 'active' ? 'default' : 'secondary'">
                    {{ tableRow.status === 'active' ? '启用' : '禁用' }}
                  </Badge>
                </TableCell>
                <TableCell class="text-right">
                  <Button variant="outline" size="sm">
                    编辑
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  </ComponentDemoPage>
</template>
