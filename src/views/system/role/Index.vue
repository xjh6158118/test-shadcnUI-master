<script setup lang="ts">
// 角色管理占位页，后续可复制用户管理 CRUD 模板
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <Card>
      <CardHeader>
        <CardTitle>角色管理</CardTitle>
        <CardDescription>演示三级菜单路由，业务逻辑待扩展</CardDescription>
      </CardHeader>
      <CardContent>
        <p class="text-muted-foreground text-sm">
          可在左侧「系统管理 → 权限管理 → 角色管理」或顶部下拉中进入此页。
        </p>
      </CardContent>
    </Card>
  </div>
</template>
