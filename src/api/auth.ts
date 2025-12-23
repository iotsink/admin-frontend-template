import request from '@/utils/request'
import type { LoginParams, LoginResponse, User } from '@/types'

/**
 * 用户登录
 */
export function login(data: LoginParams) {
  return request.post<LoginResponse>('/auth/login', data)
}

/**
 * 用户登出
 */
export function logout() {
  return request.post('/auth/logout')
}

/**
 * 刷新Token
 */
export function refreshToken(refreshToken: string) {
  return request.post<{ token: string }>('/auth/refresh', { refreshToken })
}

/**
 * 获取用户信息
 */
export function getUserInfo() {
  return request.get<User>('/auth/user')
}

/**
 * 修改密码
 */
export function changePassword(data: { oldPassword: string; newPassword: string }) {
  return request.post('/auth/change-password', data)
}

