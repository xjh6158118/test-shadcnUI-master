import { mockUserList } from '@/mock/user'
import type { UserFormPayload, UserItem } from '@/types/user'

// 内存 mock 存储，刷新页面会重置
let userStore = [...mockUserList]
let nextUserId = userStore.length + 1

/** 模拟网络延迟 */
function delay(milliseconds = 300) {
  return new Promise(resolve => setTimeout(resolve, milliseconds))
}

/** 获取用户列表 */
export async function fetchUserList(): Promise<UserItem[]> {
  await delay()
  return [...userStore]
}

/** 新增用户 */
export async function createUser(payload: UserFormPayload): Promise<UserItem> {
  await delay()
  const newUser: UserItem = {
    id: nextUserId++,
    ...payload,
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false }),
  }
  userStore = [newUser, ...userStore]
  return newUser
}

/** 更新用户 */
export async function updateUser(userId: number, payload: UserFormPayload): Promise<UserItem> {
  await delay()
  const targetIndex = userStore.findIndex(user => user.id === userId)
  if (targetIndex === -1) {
    throw new Error('用户不存在')
  }
  const updatedUser: UserItem = { ...userStore[targetIndex], ...payload }
  userStore[targetIndex] = updatedUser
  return updatedUser
}

/** 删除用户 */
export async function deleteUser(userId: number): Promise<void> {
  await delay()
  userStore = userStore.filter(user => user.id !== userId)
}

// 后端就绪后示例：
// export const fetchUserList = () => request<UserItem[]>('/api/users')
// export const createUser = (payload) => request<UserItem>('/api/users', { method: 'POST', body: JSON.stringify(payload) })
