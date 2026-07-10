# test-shadcnUI-master

Vue 3 中后台管理系统，基于 shadcn-vue 组件库搭建，含登录鉴权、菜单布局、多页签导航、基础组件页和系统管理模块。当前数据走 mock，后端接入时改 `src/api/` 即可。

## 技术栈

| 项 | 说明 |
|---|---|
| 框架 | Vue 3 + Vite 6 + TypeScript |
| UI | shadcn-vue（`reka-mira` / `mauve`） |
| 底层组件 | reka-ui |
| 图标 | `@hugeicons/vue`、`@lucide/vue` |
| 路由 | vue-router |
| 状态 | Pinia |
| 表单 | vee-validate + zod |
| 样式 | Tailwind CSS 4 |
| 包管理 | pnpm 9 |

## 主要功能

- 登录 / 退出，路由守卫，token 本地持久化
- 三种菜单布局：左侧、顶部、顶部一级 + 左侧二三级（可切换并保存）
- 面包屑、多页签、页面缓存（keep-alive）
- 基础组件页：表单、表格、树形、列表、详情
- 系统管理：用户 CRUD、角色管理、布局设置

## 快速开始

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm run build
pnpm preview
```

默认账号：`admin` / `123456`

## 目录结构

```
src/
├── api/           # 接口层
├── mock/          # mock 数据
├── types/         # 类型
├── stores/        # auth、settings、pageTabs
├── config/        # menu、navigation、settings
├── router/        # 路由与守卫
├── components/
│   ├── ui/        # shadcn-vue 组件
│   ├── layout/    # 布局
│   └── business/  # 业务组件
└── views/         # 页面
```

## 扩展模块

`types` → `mock` → `api` → `config/menu.ts` → `router` → `views`，参考用户管理页。

## 对接后端

1. `src/api/request.ts` 配置 BASE_URL 与 token
2. 各 `api/*.ts` 替换 mock 为 `request()` 调用
3. `stores/auth.ts` 登录改为真实接口

## 部署

```bash
pnpm run build
```

产物在 `dist/`，静态部署；SPA 需配置 fallback 到 `index.html`。
