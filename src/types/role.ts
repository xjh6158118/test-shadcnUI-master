// 角色模块类型定义，后续对接真 API 时保持字段一致即可

/** 角色状态：启用 / 禁用 */
export type RoleStatus = 'active' | 'disabled'

/** 角色实体（列表与详情共用） */
export interface RoleItem {
  /** 主键 ID */
  id: number
  /** 角色显示名称，如「运营人员」 */
  name: string
  /** 角色唯一编码，用于权限绑定，如 operator */
  code: string
  /** 角色说明，可为空字符串 */
  description: string
  /** 启用/禁用状态 */
  status: RoleStatus
  /** 创建时间，展示用字符串 */
  createdAt: string
}

/** 新增/编辑角色表单提交体（不含 id、createdAt） */
export interface RoleFormPayload {
  name: string
  code: string
  description: string
  status: RoleStatus
}
