<script setup lang="ts">
// 登录页：mock 账号 admin / 123456
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const username = ref('admin')
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

/** 提交登录 */
async function handleSubmit() {
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    await authStore.login(username.value.trim(), password.value)
    const redirectPath = (route.query.redirect as string) || '/dashboard'
    await router.push(redirectPath)
  }
  catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '登录失败'
  }
  finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
    <div class="flex w-full max-w-sm flex-col gap-6">
      <div class="flex items-center gap-2 self-center font-medium">
        <div class="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md">
          <span class="text-sm font-semibold">管</span>
        </div>
        中后台系统
      </div>

      <Card>
        <CardHeader>
          <CardTitle>登录</CardTitle>
          <CardDescription>请输入账号密码，测试账号 admin / 123456</CardDescription>
        </CardHeader>
        <CardContent>
          <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
            <div class="grid gap-2">
              <Label for="username">账号</Label>
              <Input
                id="username"
                v-model="username"
                placeholder="请输入账号"
                autocomplete="username"
              />
            </div>
            <div class="grid gap-2">
              <Label for="password">密码</Label>
              <Input
                id="password"
                v-model="password"
                type="password"
                placeholder="请输入密码"
                autocomplete="current-password"
              />
            </div>
            <p v-if="errorMessage" class="text-destructive text-xs">
              {{ errorMessage }}
            </p>
            <Button type="submit" class="w-full" :disabled="isSubmitting">
              {{ isSubmitting ? '登录中...' : '登录' }}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
