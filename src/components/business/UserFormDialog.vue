<script setup lang="ts">
// 用户新增/编辑弹窗表单
import { watch } from 'vue'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z } from 'zod'
import type { UserFormPayload, UserItem } from '@/types/user'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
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
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const props = defineProps<{
  open: boolean
  editingUser: UserItem | null
}>()

const emit = defineEmits<{
  'update:open': [open: boolean]
  submit: [payload: UserFormPayload]
}>()

const formSchema = toTypedSchema(
  z.object({
    name: z.string().min(1, '请输入姓名'),
    phone: z.string().min(11, '请输入正确的手机号').max(11, '请输入正确的手机号'),
    status: z.enum(['active', 'disabled']),
  }),
)

const { handleSubmit, resetForm, setValues } = useForm({
  validationSchema: formSchema,
  initialValues: {
    name: '',
    phone: '',
    status: 'active' as const,
  },
})

// 编辑时回填表单
watch(
  () => [props.open, props.editingUser] as const,
  ([isOpen, editingUser]) => {
    if (!isOpen) {
      return
    }

    if (editingUser) {
      setValues({
        name: editingUser.name,
        phone: editingUser.phone,
        status: editingUser.status,
      })
    }
    else {
      resetForm({
        values: { name: '', phone: '', status: 'active' },
      })
    }
  },
)

const onSubmit = handleSubmit((formValues) => {
  emit('submit', formValues)
})

function handleOpenChange(isOpen: boolean) {
  emit('update:open', isOpen)
}
</script>

<template>
  <Dialog :open="open" @update:open="handleOpenChange">
    <DialogContent class="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>{{ editingUser ? '编辑用户' : '新增用户' }}</DialogTitle>
        <DialogDescription>
          {{ editingUser ? '修改用户基本信息' : '填写用户信息后保存' }}
        </DialogDescription>
      </DialogHeader>

      <form class="grid gap-4" @submit.prevent="onSubmit">
        <FormField v-slot="{ componentField }" name="name">
          <FormItem>
            <FormLabel>姓名</FormLabel>
            <FormControl>
              <Input placeholder="请输入姓名" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="phone">
          <FormItem>
            <FormLabel>手机号</FormLabel>
            <FormControl>
              <Input placeholder="请输入手机号" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="status">
          <FormItem>
            <FormLabel>状态</FormLabel>
            <Select v-bind="componentField">
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="请选择状态" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="active">
                  启用
                </SelectItem>
                <SelectItem value="disabled">
                  禁用
                </SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        </FormField>

        <DialogFooter>
          <Button type="button" variant="outline" @click="handleOpenChange(false)">
            取消
          </Button>
          <Button type="submit">
            保存
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
