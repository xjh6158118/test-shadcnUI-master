// 用户模块类型定义，后续对接真 API 时保持字段一致即可

/** 用户状态：启用 / 禁用 */
export type UserStatus = 'active' | 'disabled'

/** 用户实体 */
export interface UserItem {
  id: number
  name: string
  phone: string
  status: UserStatus
  createdAt: string
}

/** 新增/编辑用户表单 */
export interface UserFormPayload {
  name: string
  phone: string
  status: UserStatus
}
