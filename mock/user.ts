import Mock from 'mockjs'
import type { User } from '../src/types'

const { Random } = Mock

// 生成用户数据
function generateUsers(count: number = 50): User[] {
  const users: User[] = []
  const roles = ['admin', 'manager', 'developer', 'user', 'guest']
  const roleNames = ['系统管理员', '项目经理', '开发人员', '普通用户', '访客']
  const statuses: ('active' | 'inactive' | 'locked')[] = ['active', 'inactive', 'locked']
  const genders: ('male' | 'female' | 'other')[] = ['male', 'female']
  const departments = ['研发部', '产品部', '运营部', '市场部', '人事部', '财务部']
  const positions = ['总监', '经理', '主管', '专员', '助理']

  for (let i = 1; i <= count; i++) {
    const roleIndex = Math.floor(Math.random() * roles.length)
    const gender = genders[Math.floor(Math.random() * genders.length)]
    
    users.push({
      id: `user-${i}`,
      username: `user${String(i).padStart(3, '0')}`,
      nickname: Random.cname(),
      email: Random.email(),
      phone: `1${Random.integer(3, 9)}${String(Random.integer(0, 999999999)).padStart(9, '0')}`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`,
      role: roles[roleIndex],
      roleId: `role-${roleIndex + 1}`,
      roleName: roleNames[roleIndex],
      status: i === 1 ? 'active' : statuses[Math.floor(Math.random() * statuses.length)],
      gender,
      department: departments[Math.floor(Math.random() * departments.length)],
      position: positions[Math.floor(Math.random() * positions.length)],
      lastLoginTime: Random.datetime(),
      lastLoginIp: Random.ip(),
      remark: i % 3 === 0 ? Random.csentence(10, 20) : undefined,
      createdAt: Random.datetime(),
      updatedAt: Random.datetime(),
    })
  }

  // 确保第一个用户是管理员
  users[0].username = 'admin'
  users[0].nickname = '超级管理员'
  users[0].role = 'admin'
  users[0].roleId = 'role-1'
  users[0].roleName = '系统管理员'
  users[0].status = 'active'

  return users
}

let users = generateUsers()

export default [
  // 获取用户列表
  {
    url: '/api/users',
    method: 'get',
    response: ({ query }: any) => {
      const { page = 1, pageSize = 10, keyword = '', status = '', roleId = '' } = query
      
      let filteredUsers = users

      // 关键字搜索
      if (keyword) {
        filteredUsers = filteredUsers.filter(user =>
          user.username.includes(keyword) ||
          user.nickname?.includes(keyword) ||
          user.email.includes(keyword) ||
          user.phone.includes(keyword)
        )
      }

      // 状态筛选
      if (status) {
        filteredUsers = filteredUsers.filter(user => user.status === status)
      }

      // 角色筛选
      if (roleId) {
        filteredUsers = filteredUsers.filter(user => user.roleId === roleId)
      }

      const start = (page - 1) * pageSize
      const end = start + pageSize
      const list = filteredUsers.slice(start, end)

      return {
        code: 200,
        message: 'success',
        data: {
          list,
          total: filteredUsers.length,
          page: Number(page),
          pageSize: Number(pageSize),
        },
      }
    },
  },

  // 获取用户详情
  {
    url: '/api/users/:id',
    method: 'get',
    response: ({ query }: any) => {
      const user = users.find(u => u.id === query.id)
      return {
        code: user ? 200 : 404,
        message: user ? 'success' : '用户不存在',
        data: user,
      }
    },
  },

  // 创建用户
  {
    url: '/api/users',
    method: 'post',
    response: ({ body }: any) => {
      const newUser: User = {
        id: `user-${Date.now()}`,
        username: body.username,
        nickname: body.nickname,
        email: body.email,
        phone: body.phone,
        avatar: body.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
        role: body.role,
        roleId: body.roleId,
        roleName: body.roleName,
        status: body.status || 'active',
        gender: body.gender,
        department: body.department,
        position: body.position,
        remark: body.remark,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      users.unshift(newUser)
      return {
        code: 200,
        message: '创建成功',
        data: newUser,
      }
    },
  },

  // 更新用户
  {
    url: '/api/users/:id',
    method: 'put',
    response: ({ query, body }: any) => {
      const index = users.findIndex(u => u.id === query.id)
      if (index > -1) {
        users[index] = {
          ...users[index],
          ...body,
          updatedAt: new Date().toISOString(),
        }
        return {
          code: 200,
          message: '更新成功',
          data: users[index],
        }
      }
      return {
        code: 404,
        message: '用户不存在',
        data: null,
      }
    },
  },

  // 删除用户
  {
    url: '/api/users/:id',
    method: 'delete',
    response: ({ query }: any) => {
      const index = users.findIndex(u => u.id === query.id)
      if (index > -1) {
        users.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null,
        }
      }
      return {
        code: 404,
        message: '用户不存在',
        data: null,
      }
    },
  },

  // 批量删除用户
  {
    url: '/api/users/batch-delete',
    method: 'post',
    response: ({ body }: any) => {
      const { ids } = body
      users = users.filter(u => !ids.includes(u.id))
      return {
        code: 200,
        message: '批量删除成功',
        data: null,
      }
    },
  },

  // 重置密码
  {
    url: '/api/users/:id/reset-password',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '密码重置成功',
        data: null,
      }
    },
  },

  // 分配角色
  {
    url: '/api/users/:id/roles',
    method: 'post',
    response: ({ query, body }: any) => {
      const index = users.findIndex(u => u.id === query.id)
      if (index > -1) {
        users[index].roleId = body.roleIds[0] // 简化处理，只取第一个
        users[index].updatedAt = new Date().toISOString()
        return {
          code: 200,
          message: '角色分配成功',
          data: users[index],
        }
      }
      return {
        code: 404,
        message: '用户不存在',
        data: null,
      }
    },
  },

  // 修改用户状态
  {
    url: '/api/users/:id/status',
    method: 'put',
    response: ({ query, body }: any) => {
      const index = users.findIndex(u => u.id === query.id)
      if (index > -1) {
        users[index].status = body.status
        users[index].updatedAt = new Date().toISOString()
        return {
          code: 200,
          message: '状态修改成功',
          data: users[index],
        }
      }
      return {
        code: 404,
        message: '用户不存在',
        data: null,
      }
    },
  },

  // 导出用户
  {
    url: '/api/users/export',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '导出成功',
        data: users,
      }
    },
  },
]
