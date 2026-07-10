<script setup lang="ts">
/**
 * 登录页
 *
 * 功能：
 * - mock 账号 admin / 123456 登录
 * - 「记住我」控制 token 过期时长（见 stores/auth.ts）
 * - 左右分栏布局，大屏左侧品牌区 + 右侧表单
 */
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { readRememberMePreference, readSavedUsername, useAuthStore } from '@/stores/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

/* ---- 表单状态：从 localStorage 恢复记住我与已保存账号 ---- */
const username = ref(readSavedUsername() || 'admin')
const password = ref('')
const rememberMe = ref(readRememberMePreference())
const errorMessage = ref('')
const isSubmitting = ref(false)

/**
 * 提交登录
 *
 * 流程：
 * 1. 调用 authStore.login，传入 rememberMe 决定过期时长
 * 2. 成功后跳转 redirect 参数指定页，默认 /dashboard
 * 3. 失败则展示错误信息
 */
async function handleSubmit() {
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    /* ---- 登录：token 与过期时间写入 localStorage ---- */
    await authStore.login(username.value.trim(), password.value, rememberMe.value)

    /* ---- 跳转：优先 redirect 参数，否则工作台 ---- */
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
  <div class="relative flex min-h-svh overflow-hidden">
    <!-- 背景层：primary 主题色渐变光晕，增加视觉层次 -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-background"
    >
      <div class="absolute -top-32 -left-32 size-[28rem] rounded-full bg-primary/15 blur-3xl" />
      <div class="absolute top-1/3 -right-24 size-[22rem] rounded-full bg-chart-2/10 blur-3xl" />
      <div class="absolute -bottom-20 left-1/3 size-[20rem] rounded-full bg-chart-1/10 blur-3xl" />
    </div>

    <!-- 左侧品牌区：lg 及以上屏幕展示，与右侧表单形成分栏 -->
    <aside
      class="relative hidden w-[44%] flex-col justify-between overflow-hidden border-r border-border/60 bg-muted/30 p-12 lg:flex"
    >
      <!-- Logo + 系统名称 -->
      <div class="relative z-10 flex items-center gap-3">
        <div class="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-xl shadow-lg shadow-primary/25">
          <span class="text-base font-semibold">管</span>
        </div>
        <span class="text-lg font-semibold tracking-tight">中后台系统</span>
      </div>

      <!-- 品牌文案 -->
      <div class="relative z-10 space-y-4">
        <p class="text-primary text-sm font-medium tracking-wide">
          Admin Console
        </p>
        <h1 class="text-3xl leading-tight font-semibold tracking-tight">
          简洁高效的管理体验
        </h1>
        <p class="text-muted-foreground max-w-sm text-sm leading-relaxed">
          统一 mauve 主题色调，开箱即用的中后台脚手架，专注业务而非重复造轮子。
        </p>
      </div>

      <p class="text-muted-foreground relative z-10 text-xs">
        © {{ new Date().getFullYear() }} 中后台系统
      </p>

      <!-- 装饰：点阵网格 + 右下角光晕，呼应 primary 色调 -->
      <div
        aria-hidden="true"
        class="absolute inset-0 opacity-[0.35]"
        style="background-image: radial-gradient(circle at 1px 1px, oklch(0.457 0.24 277.023 / 0.12) 1px, transparent 0); background-size: 28px 28px;"
      />
      <div
        aria-hidden="true"
        class="absolute -right-16 -bottom-16 size-64 rounded-full bg-primary/20 blur-3xl"
      />
    </aside>

    <!-- 右侧登录表单区 -->
    <main class="relative flex flex-1 flex-col items-center justify-center p-6 md:p-10">
      <!-- 移动端顶部品牌标识（lg 以下隐藏左侧栏时展示） -->
      <div class="mb-8 flex items-center gap-2 lg:hidden">
        <div class="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-lg shadow-md shadow-primary/20">
          <span class="text-sm font-semibold">管</span>
        </div>
        <span class="font-medium">中后台系统</span>
      </div>

      <Card class="border-border/70 w-full max-w-md shadow-xl shadow-primary/5 backdrop-blur-sm">
        <CardHeader class="space-y-1 pb-2">
          <CardTitle class="text-xl">
            欢迎回来
          </CardTitle>
          <CardDescription>
            请输入账号密码登录，测试账号 admin / 123456
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form class="flex flex-col gap-5" @submit.prevent="handleSubmit">
            <!-- 账号 -->
            <div class="grid gap-2">
              <Label for="username">账号</Label>
              <Input
                id="username"
                v-model="username"
                placeholder="请输入账号"
                autocomplete="username"
                class="h-10"
              />
            </div>

            <!-- 密码 -->
            <div class="grid gap-2">
              <Label for="password">密码</Label>
              <Input
                id="password"
                v-model="password"
                type="password"
                placeholder="请输入密码"
                autocomplete="current-password"
                class="h-10"
              />
            </div>

            <!-- 记住我：勾选后 token 7 天有效，并保存账号便于下次回填 -->
            <div class="flex items-center gap-2.5">
              <input
                id="rememberMe"
                v-model="rememberMe"
                type="checkbox"
                class="border-input text-primary focus-visible:ring-ring size-4 rounded-[4px] border shadow-xs focus-visible:ring-2 focus-visible:outline-none"
              >
              <Label for="rememberMe" class="text-muted-foreground cursor-pointer text-sm font-normal">
                记住我（7 天内免登录）
              </Label>
            </div>

            <!-- 登录错误提示 -->
            <p v-if="errorMessage" class="text-destructive text-xs">
              {{ errorMessage }}
            </p>

            <Button
              type="submit"
              class="h-10 w-full shadow-md shadow-primary/20 transition-shadow hover:shadow-lg hover:shadow-primary/25"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? '登录中...' : '登录' }}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  </div>
</template>
