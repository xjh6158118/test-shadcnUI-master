<!--
 * @Description: 
 * @Author: X_xiao
 * @Date: 2026-06-08 16:59:15
 * @LastEditors: X_xiao
 * @LastEditTime: 2026-06-09 11:41:19
-->
<script setup lang="ts">
// 用户操作区：头像 + 退出
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { HugeiconsIcon } from '@hugeicons/vue'
import { Logout01Icon } from '@hugeicons/core-free-icons'
import { useAuthStore } from '@/stores/auth'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

defineProps<{
  compact?: boolean
}>()

const router = useRouter()
const authStore = useAuthStore()

const displayName = computed(() => authStore.userInfo?.username ?? '管理员')
const avatarText = computed(() => displayName.value.slice(0, 1).toUpperCase())

/** 退出登录 */
async function handleLogout() {
  authStore.logout()
  await router.push({ name: 'Login' })
}
</script>

<template>
  <div class="flex items-center gap-2">
    <Avatar class="size-8">
      <AvatarFallback>{{ avatarText }}</AvatarFallback>
    </Avatar>
    <div v-if="!compact" class="hidden text-left text-xs leading-tight md:grid">
      <span class="truncate font-medium">{{ displayName }}</span>
      <span class="truncate text-muted-foreground">管理员</span>
    </div>
    <Button variant="ghost" size="icon-sm" @click="handleLogout">
      <HugeiconsIcon :icon="Logout01Icon" :size="16" />
    </Button>
  </div>
</template>
