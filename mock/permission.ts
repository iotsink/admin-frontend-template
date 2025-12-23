import type { Permission } from '../src/types'

// 权限树数据
const permissions: Permission[] = [
  {
    id: '1',
    name: '仪表盘',
    code: 'dashboard',
    type: 'menu',
    path: '/dashboard',
    icon: 'DataLine',
    component: 'dashboard/index',
    sort: 1,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    name: '设备管理',
    code: 'device',
    type: 'menu',
    path: '/device',
    icon: 'Monitor',
    sort: 2,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    children: [
      {
        id: '2-1',
        name: '设备列表',
        code: 'device:list',
        type: 'menu',
        parentId: '2',
        path: '/device/list',
        component: 'device/index',
        sort: 1,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '2-1-1',
        name: '新增设备',
        code: 'device:create',
        type: 'button',
        parentId: '2-1',
        sort: 1,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '2-1-2',
        name: '编辑设备',
        code: 'device:update',
        type: 'button',
        parentId: '2-1',
        sort: 2,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '2-1-3',
        name: '删除设备',
        code: 'device:delete',
        type: 'button',
        parentId: '2-1',
        sort: 3,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '2-2',
        name: '设备分组',
        code: 'device:group',
        type: 'menu',
        parentId: '2',
        path: '/device/group',
        component: 'device/group',
        sort: 2,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '2-3',
        name: '设备日志',
        code: 'device:log',
        type: 'menu',
        parentId: '2',
        path: '/device/log',
        component: 'device/log',
        sort: 3,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    ],
  },
  {
    id: '3',
    name: '产品管理',
    code: 'product',
    type: 'menu',
    path: '/product',
    icon: 'Box',
    sort: 3,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    children: [
      {
        id: '3-1',
        name: '产品列表',
        code: 'product:list',
        type: 'menu',
        parentId: '3',
        path: '/product/list',
        component: 'product/index',
        sort: 1,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '3-2',
        name: '产品分类',
        code: 'product:category',
        type: 'menu',
        parentId: '3',
        path: '/product/category',
        component: 'product/category',
        sort: 2,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '3-3',
        name: '物模型',
        code: 'product:thing-model',
        type: 'menu',
        parentId: '3',
        path: '/product/thing-model',
        component: 'product/thing-model',
        sort: 3,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    ],
  },
  {
    id: '4',
    name: '规则引擎',
    code: 'rule',
    type: 'menu',
    path: '/rule',
    icon: 'Setting',
    component: 'rule/index',
    sort: 4,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: '5',
    name: '告警管理',
    code: 'alert',
    type: 'menu',
    path: '/alert',
    icon: 'Bell',
    component: 'alert/index',
    sort: 5,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: '6',
    name: '系统管理',
    code: 'system',
    type: 'menu',
    path: '/system',
    icon: 'Tools',
    sort: 6,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    children: [
      {
        id: '6-1',
        name: '用户管理',
        code: 'system:user',
        type: 'menu',
        parentId: '6',
        path: '/system/user',
        component: 'user/index',
        sort: 1,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '6-2',
        name: '角色管理',
        code: 'system:role',
        type: 'menu',
        parentId: '6',
        path: '/system/role',
        component: 'role/index',
        sort: 2,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '6-3',
        name: '权限管理',
        code: 'system:permission',
        type: 'menu',
        parentId: '6',
        path: '/system/permission',
        component: 'permission/index',
        sort: 3,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '6-4',
        name: '数据字典',
        code: 'system:dict',
        type: 'menu',
        parentId: '6',
        path: '/system/dict',
        component: 'dict/index',
        sort: 4,
        status: 'active',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    ],
  },
]

export default [
  // 获取权限树
  {
    url: '/api/permissions/tree',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: 'success',
        data: permissions,
      }
    },
  },

  // 获取权限列表
  {
    url: '/api/permissions',
    method: 'get',
    response: () => {
      // 展开所有权限
      const flatPermissions: Permission[] = []
      const flatten = (items: Permission[]) => {
        items.forEach(item => {
          flatPermissions.push(item)
          if (item.children) {
            flatten(item.children)
          }
        })
      }
      flatten(permissions)
      return {
        code: 200,
        message: 'success',
        data: flatPermissions,
      }
    },
  },

  // 获取菜单权限
  {
    url: '/api/permissions/menus',
    method: 'get',
    response: () => {
      const menuPermissions = permissions.filter(p => p.type === 'menu')
      return {
        code: 200,
        message: 'success',
        data: menuPermissions,
      }
    },
  },

  // 获取权限详情
  {
    url: '/api/permissions/:id',
    method: 'get',
    response: ({ query }: any) => {
      const findPermission = (items: Permission[], id: string): Permission | undefined => {
        for (const item of items) {
          if (item.id === id) return item
          if (item.children) {
            const found = findPermission(item.children, id)
            if (found) return found
          }
        }
        return undefined
      }
      
      const permission = findPermission(permissions, query.id)
      return {
        code: permission ? 200 : 404,
        message: permission ? 'success' : '权限不存在',
        data: permission,
      }
    },
  },

  // 创建权限
  {
    url: '/api/permissions',
    method: 'post',
    response: ({ body }: any) => {
      const newPermission: Permission = {
        id: `perm-${Date.now()}`,
        name: body.name,
        code: body.code,
        type: body.type,
        parentId: body.parentId,
        path: body.path,
        icon: body.icon,
        component: body.component,
        sort: body.sort || 999,
        status: body.status || 'active',
        description: body.description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      if (body.parentId) {
        // 查找父权限并添加子权限
        const findAndAddChild = (items: Permission[]): boolean => {
          for (const item of items) {
            if (item.id === body.parentId) {
              if (!item.children) item.children = []
              item.children.push(newPermission)
              return true
            }
            if (item.children && findAndAddChild(item.children)) {
              return true
            }
          }
          return false
        }
        findAndAddChild(permissions)
      } else {
        permissions.push(newPermission)
      }

      return {
        code: 200,
        message: '创建成功',
        data: newPermission,
      }
    },
  },

  // 更新权限
  {
    url: '/api/permissions/:id',
    method: 'put',
    response: ({ query, body }: any) => {
      const updatePermission = (items: Permission[]): boolean => {
        for (let i = 0; i < items.length; i++) {
          if (items[i].id === query.id) {
            items[i] = {
              ...items[i],
              ...body,
              updatedAt: new Date().toISOString(),
            }
            return true
          }
          if (items[i].children && updatePermission(items[i].children!)) {
            return true
          }
        }
        return false
      }

      if (updatePermission(permissions)) {
        return {
          code: 200,
          message: '更新成功',
          data: null,
        }
      }
      return {
        code: 404,
        message: '权限不存在',
        data: null,
      }
    },
  },

  // 删除权限
  {
    url: '/api/permissions/:id',
    method: 'delete',
    response: ({ query }: any) => {
      const deletePermission = (items: Permission[], parentArray: Permission[] | null = null): boolean => {
        for (let i = 0; i < items.length; i++) {
          if (items[i].id === query.id) {
            if (items[i].children && items[i].children!.length > 0) {
              return false // 有子权限不能删除
            }
            items.splice(i, 1)
            return true
          }
          if (items[i].children && deletePermission(items[i].children!, items)) {
            return true
          }
        }
        return false
      }

      if (deletePermission(permissions)) {
        return {
          code: 200,
          message: '删除成功',
          data: null,
        }
      }
      return {
        code: 400,
        message: '该权限下还有子权限，无法删除',
        data: null,
      }
    },
  },

  // 修改权限状态
  {
    url: '/api/permissions/:id/status',
    method: 'put',
    response: ({ query, body }: any) => {
      const updateStatus = (items: Permission[]): boolean => {
        for (const item of items) {
          if (item.id === query.id) {
            item.status = body.status
            item.updatedAt = new Date().toISOString()
            return true
          }
          if (item.children && updateStatus(item.children)) {
            return true
          }
        }
        return false
      }

      if (updateStatus(permissions)) {
        return {
          code: 200,
          message: '状态修改成功',
          data: null,
        }
      }
      return {
        code: 404,
        message: '权限不存在',
        data: null,
      }
    },
  },
]

