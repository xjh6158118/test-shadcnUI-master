<script setup lang="ts">
// 用户管理：列表 + 搜索 + 新增编辑 + 删除
import { computed, onMounted, ref } from 'vue'
import { createUser, deleteUser, fetchUserList, updateUser } from '@/api/user'
import type { UserFormPayload, UserItem } from '@/types/user'
import UserFormDialog from '@/components/business/UserFormDialog.vue'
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

const userList = ref<UserItem[]>([])
const searchKeyword = ref('')
const isLoading = ref(false)
const formDialogOpen = ref(false)
const editingUser = ref<UserItem | null>(null)
const deleteDialogOpen = ref(false)
const deletingUser = ref<UserItem | null>(null)

/** 按姓名或手机号过滤 */
const filteredUserList = computed(() => {
  const keyword = searchKeyword.value.trim().toLowerCase()
  if (!keyword) {
    return userList.value
  }

  return userList.value.filter((user) => {
    return user.name.toLowerCase().includes(keyword)
      || user.phone.includes(keyword)
  })
})

/** 加载用户列表 */
async function loadUserList() {
  isLoading.value = true
  try {
    userList.value = await fetchUserList()
  }
  finally {
    isLoading.value = false
  }
}

/** 打开新增弹窗 */
function openCreateDialog() {
  editingUser.value = null
  formDialogOpen.value = true
}

/** 打开编辑弹窗 */
function openEditDialog(user: UserItem) {
  editingUser.value = user
  formDialogOpen.value = true
}

/** 提交新增/编辑 */
async function handleFormSubmit(payload: UserFormPayload) {
  if (editingUser.value) {
    await updateUser(editingUser.value.id, payload)
  }
  else {
    await createUser(payload)
  }

  formDialogOpen.value = false
  await loadUserList()
}

/** 打开删除确认 */
function openDeleteDialog(user: UserItem) {
  deletingUser.value = user
  deleteDialogOpen.value = true
}

/** 确认删除 */
async function confirmDelete() {
  if (!deletingUser.value) {
    return
  }

  await deleteUser(deletingUser.value.id)
  deleteDialogOpen.value = false
  deletingUser.value = null
  await loadUserList()
}

onMounted(() => {
  loadUserList()
})
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <Card>
      <CardHeader>
        <CardTitle>用户管理</CardTitle>
        <CardDescription>管理系统用户，支持搜索、新增、编辑、删除</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <!-- 工具栏：搜索 + 新增 -->
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Input
            v-model="searchKeyword"
            class="max-w-sm"
            placeholder="搜索姓名或手机号"
          />
          <Button @click="openCreateDialog">
            新增用户
          </Button>
        </div>

        <!-- 用户表格 -->
        <div class="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>姓名</TableHead>
                <TableHead>手机号</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead class="text-right">
                  操作
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-if="isLoading">
                <TableCell colspan="5" class="text-muted-foreground text-center">
                  加载中...
                </TableCell>
              </TableRow>
              <TableRow v-else-if="filteredUserList.length === 0">
                <TableCell colspan="5" class="text-muted-foreground text-center">
                  暂无数据
                </TableCell>
              </TableRow>
              <TableRow v-for="user in filteredUserList" :key="user.id">
                <TableCell class="font-medium">
                  {{ user.name }}
                </TableCell>
                <TableCell>{{ user.phone }}</TableCell>
                <TableCell>
                  <Badge :variant="user.status === 'active' ? 'default' : 'secondary'">
                    {{ user.status === 'active' ? '启用' : '禁用' }}
                  </Badge>
                </TableCell>
                <TableCell>{{ user.createdAt }}</TableCell>
                <TableCell class="text-right">
                  <div class="flex justify-end gap-2">
                    <Button variant="outline" size="sm" @click="openEditDialog(user)">
                      编辑
                    </Button>
                    <Button variant="destructive" size="sm" @click="openDeleteDialog(user)">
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
    <UserFormDialog
      v-model:open="formDialogOpen"
      :editing-user="editingUser"
      @submit="handleFormSubmit"
    />

    <!-- 删除确认弹窗 -->
    <Dialog v-model:open="deleteDialogOpen">
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>确认删除</DialogTitle>
          <DialogDescription>
            确定要删除用户「{{ deletingUser?.name }}」吗？此操作不可撤销。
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
