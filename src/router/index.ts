import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/login/Index.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/',
      component: () => import('@/components/layout/AdminLayout.vue'),
      meta: { requiresAuth: true },
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/views/dashboard/Index.vue'),
          meta: { title: '工作台', requiresAuth: true, keepAlive: true, tabClosable: false },
        },
        {
          path: 'basic/form',
          name: 'BasicForm',
          component: () => import('@/views/basic/form/Index.vue'),
          meta: { title: '表单组件', requiresAuth: true, keepAlive: true },
        },
        {
          path: 'basic/table',
          name: 'BasicTable',
          component: () => import('@/views/basic/table/Index.vue'),
          meta: { title: '表格组件', requiresAuth: true },
        },
        {
          path: 'basic/tree',
          name: 'BasicTree',
          component: () => import('@/views/basic/tree/Index.vue'),
          meta: { title: '树形组件', requiresAuth: true },
        },
        {
          path: 'basic/list',
          name: 'BasicList',
          component: () => import('@/views/basic/list/Index.vue'),
          meta: { title: '列表组件', requiresAuth: true },
        },
        {
          path: 'basic/detail',
          name: 'BasicDetail',
          component: () => import('@/views/basic/detail/Index.vue'),
          meta: { title: '详情组件', requiresAuth: true },
        },
        {
          path: 'system/user',
          name: 'SystemUser',
          component: () => import('@/views/system/user/Index.vue'),
          meta: { title: '用户管理', requiresAuth: true },
        },
        {
          path: 'system/role',
          name: 'SystemRole',
          component: () => import('@/views/system/role/Index.vue'),
          meta: { title: '角色管理', requiresAuth: true },
        },
        {
          path: 'settings',
          name: 'Settings',
          component: () => import('@/views/settings/Index.vue'),
          meta: { title: '布局设置', requiresAuth: true },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/dashboard',
    },
  ],
})

// 路由守卫：未登录跳登录页，已登录访问登录页跳工作台
router.beforeEach((to) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth !== false)

  if (requiresAuth && !authStore.isLoggedIn) {
    return { name: 'Login', query: { redirect: to.fullPath } }
  }

  if (to.name === 'Login' && authStore.isLoggedIn) {
    return { name: 'Dashboard' }
  }

  return true
})

export default router
