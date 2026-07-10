import type { UserItem } from '@/types/user'

// 用户列表 mock 数据，后端就绪后由 api 层替换
export const mockUserList: UserItem[] = [
  { id: 1, name: '张三', phone: '13800138001', status: 'active', createdAt: '2025-01-10 09:00:00' },
  { id: 2, name: '李四', phone: '13800138002', status: 'active', createdAt: '2025-02-15 14:30:00' },
  { id: 3, name: '王五', phone: '13800138003', status: 'disabled', createdAt: '2025-03-20 11:20:00' },
  { id: 4, name: '赵六', phone: '13800138004', status: 'active', createdAt: '2025-04-05 16:45:00' },
  { id: 5, name: '钱七', phone: '13800138005', status: 'disabled', createdAt: '2025-05-18 08:10:00' },
]
