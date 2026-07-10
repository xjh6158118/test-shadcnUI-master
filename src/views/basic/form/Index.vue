<script setup lang="ts">
// 表单组件演示：Input / Select / Label / Button / 表单校验
import { ref } from 'vue'
import ComponentDemoPage from '@/components/business/ComponentDemoPage.vue'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

const formSchema = toTypedSchema(
  z.object({
    userName: z.string().min(1, '请输入姓名'),
    userEmail: z.string().email('邮箱格式不正确'),
    userRole: z.string().min(1, '请选择角色'),
  }),
)

const { handleSubmit } = useForm({
  validationSchema: formSchema,
  initialValues: {
    userName: '',
    userEmail: '',
    userRole: '',
  },
})

const submitResult = ref('')

/** 提交演示表单 */
const onSubmit = handleSubmit((formValues) => {
  submitResult.value = JSON.stringify(formValues, null, 2)
})
</script>

<template>
  <ComponentDemoPage
    title="表单组件"
    description="演示 Input、Select、Label、Button 及 vee-validate + zod 校验用法"
  >
    <Card>
      <CardHeader>
        <CardTitle>基础输入</CardTitle>
        <CardDescription>单独使用 Input、Select 组件</CardDescription>
      </CardHeader>
      <CardContent class="flex max-w-md flex-col gap-4">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium" for="demo-input">文本输入</label>
          <Input id="demo-input" placeholder="请输入内容" />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium">下拉选择</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="请选择" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="admin">
                  管理员
                </SelectItem>
                <SelectItem value="editor">
                  编辑者
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div class="flex gap-2">
          <Button>主要按钮</Button>
          <Button variant="outline">
            次要按钮
          </Button>
          <Button variant="destructive">
            危险按钮
          </Button>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>表单校验示例</CardTitle>
        <CardDescription>FormField + vee-validate 组合</CardDescription>
      </CardHeader>
      <CardContent>
        <form class="flex max-w-md flex-col gap-4" @submit.prevent="onSubmit">
          <FormField v-slot="{ componentField }" name="userName">
            <FormItem>
              <FormLabel>姓名</FormLabel>
              <FormControl>
                <Input placeholder="请输入姓名" v-bind="componentField" />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <FormField v-slot="{ componentField }" name="userEmail">
            <FormItem>
              <FormLabel>邮箱</FormLabel>
              <FormControl>
                <Input type="email" placeholder="name@example.com" v-bind="componentField" />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <FormField v-slot="{ componentField }" name="userRole">
            <FormItem>
              <FormLabel>角色</FormLabel>
              <Select v-bind="componentField">
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="请选择角色" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="admin">
                      管理员
                    </SelectItem>
                    <SelectItem value="editor">
                      编辑者
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          </FormField>

          <Button type="submit">
            提交
          </Button>
        </form>
        <pre
          v-if="submitResult"
          class="bg-muted mt-4 max-w-md rounded-md p-3 text-xs"
        >{{ submitResult }}</pre>
      </CardContent>
    </Card>
  </ComponentDemoPage>
</template>
