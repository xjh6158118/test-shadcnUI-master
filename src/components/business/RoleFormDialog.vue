<script setup lang="ts">
// 角色新增/编辑弹窗：vee-validate + zod 校验，由父页面控制开关与提交
import { watch } from 'vue'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z } from 'zod'
import type { RoleFormPayload, RoleItem } from '@/types/role'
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
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const props = defineProps<{
  /** 弹窗是否打开 */
  open: boolean
  /** 非空时为编辑模式，回填表单 */
  editingRole: RoleItem | null
}>()

const emit = defineEmits<{
  'update:open': [open: boolean]
  /** 校验通过后向父组件提交表单数据 */
  submit: [payload: RoleFormPayload]
}>()

/** 表单校验规则：编码限定小写+下划线，与权限系统命名习惯一致 */
const formSchema = toTypedSchema(
  z.object({
    name: z.string().min(1, '请输入角色名称'),
    code: z.string().min(1, '请输入角色编码').regex(/^[a-z][a-z0-9_]*$/, '编码仅支持小写字母、数字和下划线，且以字母开头'),
    description: z.string(),
    status: z.enum(['active', 'disabled']),
  }),
)

const { handleSubmit, resetForm, setValues } = useForm({
  validationSchema: formSchema,
  initialValues: {
    name: '',
    code: '',
    description: '',
    status: 'active' as const,
  },
})

// 弹窗打开时：编辑回填 / 新增重置
watch(
  () => [props.open, props.editingRole] as const,
  ([isOpen, editingRole]) => {
    if (!isOpen) {
      return
    }

    if (editingRole) {
      setValues({
        name: editingRole.name,
        code: editingRole.code,
        description: editingRole.description,
        status: editingRole.status,
      })
    }
    else {
      resetForm({
        values: { name: '', code: '', description: '', status: 'active' },
      })
    }
  },
)

/** 校验通过后抛出 submit 事件 */
const onSubmit = handleSubmit((formValues) => {
  emit('submit', formValues)
})

/** 同步弹窗开关到父组件 */
function handleOpenChange(isOpen: boolean) {
  emit('update:open', isOpen)
}
</script>

<template>
  <Dialog :open="open" @update:open="handleOpenChange">
    <DialogContent class="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>{{ editingRole ? '编辑角色' : '新增角色' }}</DialogTitle>
        <DialogDescription>
          {{ editingRole ? '修改角色基本信息' : '填写角色信息后保存' }}
        </DialogDescription>
      </DialogHeader>

      <form class="grid gap-4" @submit.prevent="onSubmit">
        <FormField v-slot="{ componentField }" name="name">
          <FormItem>
            <FormLabel>角色名称</FormLabel>
            <FormControl>
              <Input placeholder="请输入角色名称" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="code">
          <FormItem>
            <FormLabel>角色编码</FormLabel>
            <FormControl>
              <Input placeholder="如 operator" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="description">
          <FormItem>
            <FormLabel>描述</FormLabel>
            <FormControl>
              <Textarea placeholder="请输入角色描述" v-bind="componentField" />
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
