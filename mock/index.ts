// Mock 入口文件
import auth from './auth'
import user from './user'
import role from './role'
import permission from './permission'
import dict from './dict'

// 合并所有 Mock 配置
export default [
  ...auth,
  ...user,
  ...role,
  ...permission,
  ...dict,
]
