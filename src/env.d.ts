/// <reference types="vite/client" />

// hugeicons 子路径导入类型声明（避免走整包入口，同时补齐 TS 类型）
declare module '@hugeicons/core-free-icons/*' {
  type IconSvgObject = ([string, Record<string, string | number>])[]

  const icon: IconSvgObject
  export default icon
}

// Vue 单文件组件类型声明
declare module '*.vue' {
  import type { DefineComponent } from 'vue'

  const component: DefineComponent<object, object, unknown>
  export default component
}
