<script setup lang="ts">
// 树形组件演示：可展开/收起的层级节点
import { ref } from 'vue'
import { HugeiconsIcon } from '@hugeicons/vue'
import { ArrowDown01Icon, ArrowRight01Icon, Folder01Icon, File01Icon } from '@hugeicons/core-free-icons'
import ComponentDemoPage from '@/components/business/ComponentDemoPage.vue'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

/** 树节点类型 */
interface TreeNodeItem {
  nodeKey: string
  label: string
  type: 'folder' | 'file'
  children?: TreeNodeItem[]
}

/** 演示用树形数据 */
const treeData: TreeNodeItem[] = [
  {
    nodeKey: 'system',
    label: '系统管理',
    type: 'folder',
    children: [
      {
        nodeKey: 'user',
        label: '用户管理',
        type: 'file',
      },
      {
        nodeKey: 'role',
        label: '角色管理',
        type: 'file',
      },
    ],
  },
  {
    nodeKey: 'basic',
    label: '基础组件',
    type: 'folder',
    children: [
      {
        nodeKey: 'form',
        label: '表单组件',
        type: 'file',
      },
      {
        nodeKey: 'table',
        label: '表格组件',
        type: 'file',
      },
    ],
  },
]

const expandedKeys = ref<Set<string>>(new Set(['system', 'basic']))
const selectedKey = ref('user')

/** 切换节点展开状态 */
function toggleExpand(nodeKey: string) {
  const nextKeys = new Set(expandedKeys.value)
  if (nextKeys.has(nodeKey)) {
    nextKeys.delete(nodeKey)
  }
  else {
    nextKeys.add(nodeKey)
  }
  expandedKeys.value = nextKeys
}

/** 选中节点 */
function selectNode(nodeKey: string) {
  selectedKey.value = nodeKey
}
</script>

<template>
  <ComponentDemoPage
    title="树形组件"
    description="演示层级数据的展开收起与选中高亮（可基于此封装 Tree 业务组件）"
  >
    <Card>
      <CardHeader>
        <CardTitle>目录树</CardTitle>
        <CardDescription>点击文件夹图标展开/收起，点击节点选中</CardDescription>
      </CardHeader>
      <CardContent class="max-w-sm">
        <ul class="flex flex-col gap-1">
          <template v-for="treeNode in treeData" :key="treeNode.nodeKey">
            <li>
              <div class="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  @click="toggleExpand(treeNode.nodeKey)"
                >
                  <HugeiconsIcon
                    :icon="expandedKeys.has(treeNode.nodeKey) ? ArrowDown01Icon : ArrowRight01Icon"
                    :size="14"
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  class="flex-1 justify-start"
                  :class="cn(selectedKey === treeNode.nodeKey && 'bg-muted')"
                  @click="selectNode(treeNode.nodeKey)"
                >
                  <HugeiconsIcon :icon="Folder01Icon" :size="16" />
                  {{ treeNode.label }}
                </Button>
              </div>
              <ul
                v-if="expandedKeys.has(treeNode.nodeKey)"
                class="mt-1 flex flex-col gap-1 pl-8"
              >
                <li
                  v-for="childNode in treeNode.children"
                  :key="childNode.nodeKey"
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    class="w-full justify-start"
                    :class="cn(selectedKey === childNode.nodeKey && 'bg-muted')"
                    @click="selectNode(childNode.nodeKey)"
                  >
                    <HugeiconsIcon :icon="File01Icon" :size="16" />
                    {{ childNode.label }}
                  </Button>
                </li>
              </ul>
            </li>
          </template>
        </ul>
        <p class="text-muted-foreground mt-4 text-xs">
          当前选中：{{ selectedKey }}
        </p>
      </CardContent>
    </Card>
  </ComponentDemoPage>
</template>
