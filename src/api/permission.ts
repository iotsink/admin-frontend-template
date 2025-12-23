import request from '@/utils/request'
import type { Permission } from '@/types'

// 获取权限树
export function getPermissionTree() {
  return request.get<Permission[]>('/permissions/tree')
}

// 获取权限列表
export function getPermissionList(params?: any) {
  return request.get<Permission[]>('/permissions', { params })
}

// 获取权限详情
export function getPermissionDetail(id: string) {
  return request.get<Permission>(`/permissions/${id}`)
}

// 创建权限
export function createPermission(data: Partial<Permission>) {
  return request.post<Permission>('/permissions', data)
}

// 更新权限
export function updatePermission(id: string, data: Partial<Permission>) {
  return request.put<Permission>(`/permissions/${id}`, data)
}

// 删除权限
export function deletePermission(id: string) {
  return request.delete(`/permissions/${id}`)
}

// 修改权限状态
export function updatePermissionStatus(id: string, status: 'active' | 'inactive') {
  return request.put(`/permissions/${id}/status`, { status })
}

// 获取菜单权限（用于菜单渲染）
export function getMenuPermissions() {
  return request.get<Permission[]>('/permissions/menus')
}

