// 通用响应类型
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 分页参数
export interface PageParams {
  page: number
  pageSize: number
  keyword?: string
  [key: string]: any
}

// 分页响应
export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 用户类型
export interface User {
  id: string
  username: string
  nickname?: string
  email: string
  phone: string
  avatar?: string
  role: string
  roleId?: string
  roleName?: string
  roles?: Role[]
  status: 'active' | 'inactive' | 'locked'
  gender?: 'male' | 'female' | 'other'
  department?: string
  position?: string
  lastLoginTime?: string
  lastLoginIp?: string
  remark?: string
  createdAt: string
  updatedAt: string
}

// 角色类型
export interface Role {
  id: string
  name: string
  code: string
  description?: string
  status: 'active' | 'inactive'
  sort?: number
  permissions?: Permission[]
  permissionIds?: string[]
  userCount?: number
  createdAt: string
  updatedAt: string
}

// 权限类型
export interface Permission {
  id: string
  name: string
  code: string
  type: 'menu' | 'button' | 'api'
  parentId?: string
  path?: string
  icon?: string
  component?: string
  sort?: number
  status: 'active' | 'inactive'
  description?: string
  children?: Permission[]
  createdAt: string
  updatedAt: string
}

// 数据字典类型
export interface DictType {
  id: string
  name: string
  code: string
  description?: string
  status: 'active' | 'inactive'
  sort?: number
  createdAt: string
  updatedAt: string
}

export interface DictData {
  id: string
  typeId: string
  typeCode: string
  label: string
  value: string
  sort?: number
  status: 'active' | 'inactive'
  isDefault?: boolean
  cssClass?: string
  listClass?: string
  remark?: string
  createdAt: string
  updatedAt: string
}

// 登录参数
export interface LoginParams {
  username: string
  password: string
  captcha?: string
}

// 登录响应
export interface LoginResponse {
  token: string
  refreshToken: string
  user: User
}

// 菜单类型
export interface MenuItem {
  id: string
  path: string
  name: string
  title: string
  icon?: string
  component?: string
  redirect?: string
  children?: MenuItem[]
  meta?: {
    hidden?: boolean
    keepAlive?: boolean
    permission?: string[]
  }
}
