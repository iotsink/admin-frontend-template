import type { LoginParams, LoginResponse, User } from '../src/types'

// 模拟用户数据
const users = [
  {
    id: 'user-1',
    username: 'admin',
    password: 'admin123',
    nickname: '超级管理员',
    email: 'admin@example.com',
    phone: '13800138000',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    role: 'admin',
    roleId: 'role-1',
    roleName: '系统管理员',
    status: 'active' as const,
    gender: 'male' as const,
    department: '研发部',
    position: '总监',
    lastLoginTime: new Date().toISOString(),
    lastLoginIp: '127.0.0.1',
    remark: '系统超级管理员',
    createdAt: '2024-01-01 00:00:00',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-2',
    username: 'manager',
    password: 'manager123',
    nickname: '项目经理',
    email: 'manager@example.com',
    phone: '13800138001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager',
    role: 'manager',
    roleId: 'role-2',
    roleName: '项目经理',
    status: 'active' as const,
    gender: 'female' as const,
    department: '产品部',
    position: '经理',
    lastLoginTime: new Date().toISOString(),
    lastLoginIp: '127.0.0.1',
    remark: '负责项目管理',
    createdAt: '2024-01-01 00:00:00',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-3',
    username: 'user',
    password: 'user123',
    nickname: '普通用户',
    email: 'user@example.com',
    phone: '13800138002',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
    role: 'user',
    roleId: 'role-4',
    roleName: '普通用户',
    status: 'active' as const,
    gender: 'male' as const,
    department: '运营部',
    position: '专员',
    lastLoginTime: new Date().toISOString(),
    lastLoginIp: '127.0.0.1',
    remark: '普通用户',
    createdAt: '2024-01-01 00:00:00',
    updatedAt: new Date().toISOString(),
  },
]

// 生成 Token
function generateToken(username: string): string {
  return `mock_token_${username}_${Date.now()}`
}

export default [
  // 登录
  {
    url: '/api/auth/login',
    method: 'post',
    response: ({ body }: any) => {
      const { username, password } = body as LoginParams

      // 验证用户名和密码
      const user = users.find(u => u.username === username && u.password === password)

      if (!user) {
        return {
          code: 401,
          message: '用户名或密码错误',
          data: null,
        }
      }

      // 检查用户状态
      if (user.status !== 'active') {
        return {
          code: 403,
          message: '账号已被禁用',
          data: null,
        }
      }

      // 生成 token
      const token = generateToken(user.username)
      const refreshToken = `refresh_${token}`

      // 更新最后登录时间
      user.lastLoginTime = new Date().toISOString()
      user.lastLoginIp = '127.0.0.1'

      // 返回不包含密码的用户信息
      const { password: _, ...userInfo } = user

      return {
        code: 200,
        message: '登录成功',
        data: {
          token,
          refreshToken,
          user: userInfo,
        } as LoginResponse,
      }
    },
  },

  // 登出
  {
    url: '/api/auth/logout',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '登出成功',
        data: null,
      }
    },
  },

  // 刷新 Token
  {
    url: '/api/auth/refresh',
    method: 'post',
    response: ({ body }: any) => {
      const { refreshToken } = body

      if (!refreshToken || !refreshToken.startsWith('refresh_')) {
        return {
          code: 401,
          message: 'refresh token 无效',
          data: null,
        }
      }

      // 生成新的 token
      const newToken = generateToken('refreshed_user')

      return {
        code: 200,
        message: '刷新成功',
        data: {
          token: newToken,
        },
      }
    },
  },

  // 获取用户信息
  {
    url: '/api/auth/user',
    method: 'get',
    response: ({ headers }: any) => {
      const token = headers?.authorization?.replace('Bearer ', '')

      if (!token || !token.startsWith('mock_token_')) {
        return {
          code: 401,
          message: '未授权',
          data: null,
        }
      }

      // 从 token 中提取用户名
      const parts = token.split('_')
      const username = parts[2]

      const user = users.find(u => u.username === username)

      if (!user) {
        return {
          code: 401,
          message: '用户不存在',
          data: null,
        }
      }

      // 返回不包含密码的用户信息
      const { password: _, ...userInfo } = user

      return {
        code: 200,
        message: 'success',
        data: userInfo as User,
      }
    },
  },

  // 修改密码
  {
    url: '/api/auth/change-password',
    method: 'post',
    response: ({ body, headers }: any) => {
      const { oldPassword, newPassword } = body
      const token = headers?.authorization?.replace('Bearer ', '')

      if (!token || !token.startsWith('mock_token_')) {
        return {
          code: 401,
          message: '未授权',
          data: null,
        }
      }

      // 从 token 中提取用户名
      const parts = token.split('_')
      const username = parts[2]

      const user = users.find(u => u.username === username)

      if (!user) {
        return {
          code: 401,
          message: '用户不存在',
          data: null,
        }
      }

      // 验证旧密码
      if (user.password !== oldPassword) {
        return {
          code: 400,
          message: '原密码错误',
          data: null,
        }
      }

      // 更新密码
      user.password = newPassword
      user.updatedAt = new Date().toISOString()

      return {
        code: 200,
        message: '密码修改成功',
        data: null,
      }
    },
  },
]

