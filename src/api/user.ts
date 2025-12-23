import request from '@/utils/request'
import type { User, Role, PageParams, PageResult } from '@/types'

// 获取用户列表
export function getUserList(params: PageParams) {
  return request.get<PageResult<User>>('/users', { params })
}

// 获取用户详情
export function getUserDetail(id: string) {
  return request.get<User>(`/users/${id}`)
}

// 创建用户
export function createUser(data: Partial<User>) {
  return request.post<User>('/users', data)
}

// 更新用户
export function updateUser(id: string, data: Partial<User>) {
  return request.put<User>(`/users/${id}`, data)
}

// 删除用户
export function deleteUser(id: string) {
  return request.delete(`/users/${id}`)
}

// 批量删除用户
export function batchDeleteUsers(ids: string[]) {
  return request.post('/users/batch-delete', { ids })
}

// 重置密码
export function resetPassword(id: string, password: string) {
  return request.post(`/users/${id}/reset-password`, { password })
}

// 分配角色
export function assignRoles(userId: string, roleIds: string[]) {
  return request.post(`/users/${userId}/roles`, { roleIds })
}

// 修改用户状态
export function updateUserStatus(id: string, status: 'active' | 'inactive' | 'locked') {
  return request.put(`/users/${id}/status`, { status })
}

// 获取所有角色列表（用于用户分配）
export function getAllRoles() {
  return request.get<Role[]>('/roles/all')
}

// 导出用户
export function exportUsers(params: PageParams) {
  return request.get('/users/export', { params, responseType: 'blob' })
}

