<script setup lang="ts">
// 内容区顶栏：侧边栏折叠按钮 + 面包屑 + 页签栏
import { onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useBreadcrumb } from '@/composables/useBreadcrumb'
import PageTabBar from '@/components/layout/PageTabBar.vue'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { usePageTabsStore } from '@/stores/pageTabs'
import { useSettingsStore } from '@/stores/settings'

defineProps<{
  showSidebarTrigger?: boolean
}>()

const currentRoute = useRoute()
const settingsStore = useSettingsStore()
const pageTabsStore = usePageTabsStore()
const { showBreadcrumb, showPageTabs } = storeToRefs(settingsStore)
const { breadcrumbTrail } = useBreadcrumb()

/** 路由变化时同步页签状态 */
watch(
  () => currentRoute.fullPath,
  () => {
    pageTabsStore.syncTabFromRoute(currentRoute)
  },
  { immediate: true },
)

onMounted(() => {
  pageTabsStore.ensureHomeTab()
})
</script>

<template>
  <header class="bg-background flex shrink-0 flex-col border-b">
    <div class="flex h-(--header-height) items-center gap-2 px-4">
      <SidebarTrigger
        v-if="showSidebarTrigger"
        class="-ml-1"
      />
      <!-- 竖线：侧边栏按钮与内容区的装饰分隔，h-4 故意只显示一小段 -->
      <Separator
        v-if="showSidebarTrigger"
        orientation="vertical"
        class="mr-2 data-[orientation=vertical]:h-4"
      />

      <Breadcrumb
        v-if="showBreadcrumb"
        class="min-w-0 flex-1"
      >
        <BreadcrumbList>
          <template
            v-for="(trailItem, trailIndex) in breadcrumbTrail"
            :key="`${trailItem.title}-${trailIndex}`"
          >
            <BreadcrumbItem>
              <BreadcrumbLink
                v-if="trailItem.path && trailIndex < breadcrumbTrail.length - 1"
                as-child
              >
                <RouterLink :to="trailItem.path">
                  {{ trailItem.title }}
                </RouterLink>
              </BreadcrumbLink>
              <BreadcrumbPage v-else>
                {{ trailItem.title }}
              </BreadcrumbPage>
            </BreadcrumbItem>
            <BreadcrumbSeparator v-if="trailIndex < breadcrumbTrail.length - 1" />
          </template>
        </BreadcrumbList>
      </Breadcrumb>
    </div>

    <div
      v-if="showPageTabs"
      class="border-t px-4"
    >
      <PageTabBar />
    </div>
  </header>
</template>
