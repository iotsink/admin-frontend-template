import request from '@/utils/request'
import type { Role, Permission, PageParams, PageResult } from '@/types'

// 获取角色列表
export function getRoleList(params: PageParams) {
  return request.get<PageResult<Role>>('/roles', { params })
}

// 获取所有角色
export function getAllRoles() {
  return request.get<Role[]>('/roles/all')
}

// 获取角色详情
export function getRoleDetail(id: string) {
  return request.get<Role>(`/roles/${id}`)
}

// 创建角色
export function createRole(data: Partial<Role>) {
  return request.post<Role>('/roles', data)
}

// 更新角色
export function updateRole(id: string, data: Partial<Role>) {
  return request.put<Role>(`/roles/${id}`, data)
}

// 删除角色
export function deleteRole(id: string) {
  return request.delete(`/roles/${id}`)
}

// 分配权限
export function assignPermissions(roleId: string, permissionIds: string[]) {
  return request.post(`/roles/${roleId}/permissions`, { permissionIds })
}

// 获取角色的权限
export function getRolePermissions(roleId: string) {
  return request.get<Permission[]>(`/roles/${roleId}/permissions`)
}

// 修改角色状态
export function updateRoleStatus(id: string, status: 'active' | 'inactive') {
  return request.put(`/roles/${id}/status`, { status })
}

// 复制角色
export function copyRole(id: string, name: string) {
  return request.post(`/roles/${id}/copy`, { name })
}

