<script setup lang="ts">
// 角色管理：列表 + 搜索 + 新增编辑 + 删除
import { computed, onMounted, ref } from 'vue'
import { createRole, deleteRole, fetchRoleList, updateRole } from '@/api/role'
import type { RoleFormPayload, RoleItem } from '@/types/role'
import RoleFormDialog from '@/components/business/RoleFormDialog.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const roleList = ref<RoleItem[]>([])
const searchKeyword = ref('')
const isLoading = ref(false)
/** 新增/编辑表单弹窗 */
const formDialogOpen = ref(false)
const editingRole = ref<RoleItem | null>(null)
/** 删除二次确认弹窗 */
const deleteDialogOpen = ref(false)
const deletingRole = ref<RoleItem | null>(null)

/** 按名称或编码过滤 */
const filteredRoleList = computed(() => {
  const keyword = searchKeyword.value.trim().toLowerCase()
  if (!keyword) {
    return roleList.value
  }

  return roleList.value.filter((role) => {
    return role.name.toLowerCase().includes(keyword)
      || role.code.toLowerCase().includes(keyword)
  })
})

/** 加载角色列表 */
async function loadRoleList() {
  isLoading.value = true
  try {
    roleList.value = await fetchRoleList()
  }
  finally {
    isLoading.value = false
  }
}

/** 打开新增弹窗 */
function openCreateDialog() {
  editingRole.value = null
  formDialogOpen.value = true
}

/** 打开编辑弹窗 */
function openEditDialog(role: RoleItem) {
  editingRole.value = role
  formDialogOpen.value = true
}

/** 提交新增/编辑 */
async function handleFormSubmit(payload: RoleFormPayload) {
  if (editingRole.value) {
    await updateRole(editingRole.value.id, payload)
  }
  else {
    await createRole(payload)
  }

  formDialogOpen.value = false
  await loadRoleList()
}

/** 打开删除确认 */
function openDeleteDialog(role: RoleItem) {
  deletingRole.value = role
  deleteDialogOpen.value = true
}

/** 确认删除 */
async function confirmDelete() {
  if (!deletingRole.value) {
    return
  }

  await deleteRole(deletingRole.value.id)
  deleteDialogOpen.value = false
  deletingRole.value = null
  await loadRoleList()
}

onMounted(() => {
  // 进入页面时拉取角色列表
  loadRoleList()
})
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <Card>
      <CardHeader>
        <CardTitle>角色管理</CardTitle>
        <CardDescription>管理系统角色，支持搜索、新增、编辑、删除</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <!-- 工具栏：搜索 + 新增 -->
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Input
            v-model="searchKeyword"
            class="max-w-sm"
            placeholder="搜索角色名称或编码"
          />
          <Button @click="openCreateDialog">
            新增角色
          </Button>
        </div>

        <!-- 角色表格 -->
        <div class="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>角色名称</TableHead>
                <TableHead>角色编码</TableHead>
                <TableHead>描述</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead class="text-right">
                  操作
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-if="isLoading">
                <TableCell colspan="6" class="text-muted-foreground text-center">
                  加载中...
                </TableCell>
              </TableRow>
              <TableRow v-else-if="filteredRoleList.length === 0">
                <TableCell colspan="6" class="text-muted-foreground text-center">
                  暂无数据
                </TableCell>
              </TableRow>
              <TableRow v-for="role in filteredRoleList" :key="role.id">
                <TableCell class="font-medium">
                  {{ role.name }}
                </TableCell>
                <TableCell>{{ role.code }}</TableCell>
                <TableCell class="max-w-[200px] truncate">
                  {{ role.description || '—' }}
                </TableCell>
                <TableCell>
                  <Badge :variant="role.status === 'active' ? 'default' : 'secondary'">
                    {{ role.status === 'active' ? '启用' : '禁用' }}
                  </Badge>
                </TableCell>
                <TableCell>{{ role.createdAt }}</TableCell>
                <TableCell class="text-right">
                  <div class="flex justify-end gap-2">
                    <Button variant="outline" size="sm" @click="openEditDialog(role)">
                      编辑
                    </Button>
                    <Button variant="destructive" size="sm" @click="openDeleteDialog(role)">
                      删除
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>

    <!-- 新增/编辑弹窗 -->
    <RoleFormDialog
      v-model:open="formDialogOpen"
      :editing-role="editingRole"
      @submit="handleFormSubmit"
    />

    <!-- 删除确认弹窗 -->
    <Dialog v-model:open="deleteDialogOpen">
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>确认删除</DialogTitle>
          <DialogDescription>
            确定要删除角色「{{ deletingRole?.name }}」吗？此操作不可撤销。
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" @click="deleteDialogOpen = false">
            取消
          </Button>
          <Button variant="destructive" @click="confirmDelete">
            删除
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
