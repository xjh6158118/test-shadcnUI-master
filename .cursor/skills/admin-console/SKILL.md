---
name: admin-console
description: >-
  Guides development of this Vue 3 + shadcn-vue admin console: routing, auth,
  sidebar layout, CRUD pages, mock API layer, and module extension. Use when
  building admin pages, menus, tables, forms, login, or extending business
  modules in this project.
---

# 中后台系统开发（本项目）

配合 [shadcn-vue](../shadcn-vue/SKILL.md) 技能与 `.cursor/rules/admin-console.mdc` 规则使用。

## 项目约定

| 项 | 值 |
|---|---|
| 框架 | Vue 3 + Vite + TypeScript |
| UI | shadcn-vue，`style: reka-mira`，`baseColor: mauve` |
| 图标 | `@hugeicons/vue` + `@hugeicons/core-free-icons`（菜单/业务图标） |
| 包管理 | `pnpm`（见 `packageManager` 字段） |
| 路由 | `vue-router`，布局在 `AdminLayout.vue` |
| 状态 | `pinia`，登录态在 `stores/auth.ts` |
| 主题 CSS | `src/assets/index.css`（勿新建 tailwind 配置文件） |

## 目录结构

```
src/
├── api/           # 接口层，页面只调这里，不直接读 mock
├── mock/          # mock 数据
├── types/         # 业务类型
├── stores/        # pinia store
├── config/menu.ts # 侧边栏菜单配置
├── router/        # 路由 + 守卫
├── components/
│   ├── ui/        # shadcn CLI 生成，勿手改
│   ├── layout/    # AdminLayout、SiteHeader
│   └── business/  # 可复用业务组件
└── views/         # 页面（login、dashboard、system/*）
```

## 新增业务模块（标准流程）

1. **类型** → `src/types/<module>.ts`
2. **mock** → `src/mock/<module>.ts`
3. **API** → `src/api/<module>.ts`（封装 mock，预留真接口注释）
4. **菜单** → `src/config/menu.ts` 追加项，用 `RouterLink` 绑定
5. **路由** → `src/router/index.ts` 挂到 `AdminLayout` 子路由
6. **页面** → `src/views/<module>/Index.vue`，复制用户管理页改字段

## CRUD 页模板（参考用户管理）

- 列表：`Table` + `Badge` 状态
- 搜索：顶部 `Input` 前端过滤或调 API
- 新增/编辑：`Dialog` + `FormField` + `vee-validate` + `zod`
- 删除：`AlertDialog` 或 `Dialog` 二次确认
- 数据加载：页面 `onMounted` 调 `api/`，不直接 `import mock`

## 布局与菜单

- 后台页必须套 `AdminLayout`（`SidebarProvider` + `AppSidebar` + `SiteHeader` + `RouterView`）
- 菜单配置集中在 `config/menu.ts`，`AppSidebar.vue` 只负责渲染
- 侧边栏菜单项：`SidebarMenuButton as-child` + `RouterLink`
- 新页面 `meta.title` 供顶栏面包屑显示

## 登录鉴权

- mock 账号：`admin` / `123456`（`stores/auth.ts`）
- token 存 `localStorage`，路由守卫在 `router/index.ts`
- 未登录 → `/login`；已登录访问 `/login` → `/dashboard`

## shadcn-vue 注意点（本项目实测）

1. **Blocks 不可用**：`reka-mira` 风格下 `dashboard-01`、`login-03` 等 block 会 404，用 `pnpm dlx shadcn-vue@latest add <组件名>` 逐个安装
2. **tsconfig 必须有 `baseUrl`**，否则 CLI 报 `resolvedPaths: Required`
3. **组件依赖 `@lucide/vue`**：部分 UI 组件内部用 lucide，需安装；业务图标仍用 hugeicons
4. **装组件前先查**：`pnpm dlx shadcn-vue@latest info` 看已安装列表，避免重复 add

## 代码规范（用户要求）

- 新建内容必须加注释（中文，说明用途）
- 参数命名用完整语义名，禁止单字母
- 新页面 UI 风格对齐现有页面（Card 布局、间距、mauve 主题）
- 不猜、不脑补：没看到的代码/log 不说「应该是」

## 常用命令

```bash
pnpm dev
pnpm run build
pnpm dlx shadcn-vue@latest add button table form sidebar
pnpm dlx shadcn-vue@latest info
pnpm dlx shadcn-vue@latest docs button
```
