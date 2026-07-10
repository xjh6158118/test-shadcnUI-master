import type { RoleItem } from '@/types/role'

// 角色列表 mock 数据，后端就绪后由 api 层替换
export const mockRoleList: RoleItem[] = [
  // 系统内置管理员角色
  { id: 1, name: '超级管理员', code: 'super_admin', description: '拥有系统全部权限', status: 'active', createdAt: '2025-01-08 10:00:00' },
  // 日常运营角色
  { id: 2, name: '运营人员', code: 'operator', description: '负责日常业务运营', status: 'active', createdAt: '2025-02-12 15:30:00' },
  // 内容审核角色
  { id: 3, name: '审核员', code: 'auditor', description: '负责内容审核', status: 'active', createdAt: '2025-03-18 09:20:00' },
  // 只读访客，演示禁用状态
  { id: 4, name: '访客', code: 'guest', description: '只读访问权限', status: 'disabled', createdAt: '2025-04-22 14:10:00' },
]
