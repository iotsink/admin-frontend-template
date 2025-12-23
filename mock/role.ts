import Mock from 'mockjs'
import type { Role } from '../src/types'

const { Random } = Mock

// 角色数据
let roles: Role[] = [
  {
    id: 'role-1',
    name: '系统管理员',
    code: 'admin',
    description: '拥有系统所有权限',
    status: 'active',
    sort: 1,
    permissionIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    userCount: 5,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'role-2',
    name: '项目经理',
    code: 'manager',
    description: '负责项目管理和团队协调',
    status: 'active',
    sort: 2,
    permissionIds: ['1', '2', '3', '4', '5'],
    userCount: 10,
    createdAt: '2024-01-02T00:00:00.000Z',
    updatedAt: '2024-01-02T00:00:00.000Z',
  },
  {
    id: 'role-3',
    name: '开发人员',
    code: 'developer',
    description: '负责系统开发和维护',
    status: 'active',
    sort: 3,
    permissionIds: ['1', '2', '3'],
    userCount: 25,
    createdAt: '2024-01-03T00:00:00.000Z',
    updatedAt: '2024-01-03T00:00:00.000Z',
  },
  {
    id: 'role-4',
    name: '普通用户',
    code: 'user',
    description: '普通系统用户',
    status: 'active',
    sort: 4,
    permissionIds: ['1', '2'],
    userCount: 50,
    createdAt: '2024-01-04T00:00:00.000Z',
    updatedAt: '2024-01-04T00:00:00.000Z',
  },
  {
    id: 'role-5',
    name: '访客',
    code: 'guest',
    description: '只读访问权限',
    status: 'active',
    sort: 5,
    permissionIds: ['1'],
    userCount: 20,
    createdAt: '2024-01-05T00:00:00.000Z',
    updatedAt: '2024-01-05T00:00:00.000Z',
  },
]

export default [
  // 获取角色列表（分页）
  {
    url: '/api/roles',
    method: 'get',
    response: ({ query }: any) => {
      const { page = 1, pageSize = 10, keyword = '', status = '' } = query
      
      let filteredRoles = roles

      // 关键字搜索
      if (keyword) {
        filteredRoles = filteredRoles.filter(role =>
          role.name.includes(keyword) ||
          role.code.includes(keyword) ||
          role.description?.includes(keyword)
        )
      }

      // 状态筛选
      if (status) {
        filteredRoles = filteredRoles.filter(role => role.status === status)
      }

      const start = (page - 1) * pageSize
      const end = start + pageSize
      const list = filteredRoles.slice(start, end)

      return {
        code: 200,
        message: 'success',
        data: {
          list,
          total: filteredRoles.length,
          page: Number(page),
          pageSize: Number(pageSize),
        },
      }
    },
  },

  // 获取所有角色
  {
    url: '/api/roles/all',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: 'success',
        data: roles.filter(r => r.status === 'active'),
      }
    },
  },

  // 获取角色详情
  {
    url: '/api/roles/:id',
    method: 'get',
    response: ({ query }: any) => {
      const role = roles.find(r => r.id === query.id)
      return {
        code: role ? 200 : 404,
        message: role ? 'success' : '角色不存在',
        data: role,
      }
    },
  },

  // 创建角色
  {
    url: '/api/roles',
    method: 'post',
    response: ({ body }: any) => {
      const newRole: Role = {
        id: `role-${Date.now()}`,
        name: body.name,
        code: body.code,
        description: body.description,
        status: body.status || 'active',
        sort: body.sort || 999,
        permissionIds: body.permissionIds || [],
        userCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      roles.unshift(newRole)
      return {
        code: 200,
        message: '创建成功',
        data: newRole,
      }
    },
  },

  // 更新角色
  {
    url: '/api/roles/:id',
    method: 'put',
    response: ({ query, body }: any) => {
      const index = roles.findIndex(r => r.id === query.id)
      if (index > -1) {
        roles[index] = {
          ...roles[index],
          ...body,
          updatedAt: new Date().toISOString(),
        }
        return {
          code: 200,
          message: '更新成功',
          data: roles[index],
        }
      }
      return {
        code: 404,
        message: '角色不存在',
        data: null,
      }
    },
  },

  // 删除角色
  {
    url: '/api/roles/:id',
    method: 'delete',
    response: ({ query }: any) => {
      const index = roles.findIndex(r => r.id === query.id)
      if (index > -1) {
        const role = roles[index]
        if (role.userCount && role.userCount > 0) {
          return {
            code: 400,
            message: '该角色下还有用户，无法删除',
            data: null,
          }
        }
        roles.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null,
        }
      }
      return {
        code: 404,
        message: '角色不存在',
        data: null,
      }
    },
  },

  // 分配权限
  {
    url: '/api/roles/:id/permissions',
    method: 'post',
    response: ({ query, body }: any) => {
      const index = roles.findIndex(r => r.id === query.id)
      if (index > -1) {
        roles[index].permissionIds = body.permissionIds
        roles[index].updatedAt = new Date().toISOString()
        return {
          code: 200,
          message: '权限分配成功',
          data: roles[index],
        }
      }
      return {
        code: 404,
        message: '角色不存在',
        data: null,
      }
    },
  },

  // 获取角色的权限
  {
    url: '/api/roles/:id/permissions',
    method: 'get',
    response: ({ query }: any) => {
      const role = roles.find(r => r.id === query.id)
      if (role) {
        return {
          code: 200,
          message: 'success',
          data: role.permissionIds || [],
        }
      }
      return {
        code: 404,
        message: '角色不存在',
        data: [],
      }
    },
  },

  // 修改角色状态
  {
    url: '/api/roles/:id/status',
    method: 'put',
    response: ({ query, body }: any) => {
      const index = roles.findIndex(r => r.id === query.id)
      if (index > -1) {
        roles[index].status = body.status
        roles[index].updatedAt = new Date().toISOString()
        return {
          code: 200,
          message: '状态修改成功',
          data: roles[index],
        }
      }
      return {
        code: 404,
        message: '角色不存在',
        data: null,
      }
    },
  },

  // 复制角色
  {
    url: '/api/roles/:id/copy',
    method: 'post',
    response: ({ query, body }: any) => {
      const role = roles.find(r => r.id === query.id)
      if (role) {
        const newRole: Role = {
          ...role,
          id: `role-${Date.now()}`,
          name: body.name,
          code: `${role.code}_copy_${Date.now()}`,
          userCount: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        roles.unshift(newRole)
        return {
          code: 200,
          message: '复制成功',
          data: newRole,
        }
      }
      return {
        code: 404,
        message: '角色不存在',
        data: null,
      }
    },
  },
]

