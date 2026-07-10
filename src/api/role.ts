// 角色模块 API：页面只调这里，不直接读 mock
import { mockRoleList } from '@/mock/role'
import type { RoleFormPayload, RoleItem } from '@/types/role'

// 内存 mock 存储，刷新页面会重置
let roleStore = [...mockRoleList]
// 自增 ID，新增角色时使用
let nextRoleId = roleStore.length + 1

/** 模拟网络延迟 */
function delay(milliseconds = 300) {
  return new Promise(resolve => setTimeout(resolve, milliseconds))
}

/** 获取角色列表 */
export async function fetchRoleList(): Promise<RoleItem[]> {
  await delay()
  return [...roleStore]
}

/** 新增角色 */
export async function createRole(payload: RoleFormPayload): Promise<RoleItem> {
  await delay()
  const newRole: RoleItem = {
    id: nextRoleId++,
    ...payload,
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }),
  }
  roleStore = [newRole, ...roleStore]
  return newRole
}

/** 更新角色 */
export async function updateRole(roleId: number, payload: RoleFormPayload): Promise<RoleItem> {
  await delay()
  const targetIndex = roleStore.findIndex(role => role.id === roleId)
  if (targetIndex === -1) {
    throw new Error('角色不存在')
  }
  const updatedRole: RoleItem = { ...roleStore[targetIndex], ...payload }
  roleStore[targetIndex] = updatedRole
  return updatedRole
}

/** 删除角色 */
export async function deleteRole(roleId: number): Promise<void> {
  await delay()
  roleStore = roleStore.filter(role => role.id !== roleId)
}

// 后端就绪后示例（替换上方 mock 实现）：
// export const fetchRoleList = () => request<RoleItem[]>('/api/roles')
// export const createRole = (payload) => request<RoleItem>('/api/roles', { method: 'POST', body: JSON.stringify(payload) })
