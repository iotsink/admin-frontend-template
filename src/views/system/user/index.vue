<template>
  <div class="user-page">
    <!-- 搜索栏 -->
    <div class="tech-card search-bar">
      <el-form :inline="true" :model="searchForm">
        <el-form-item label="关键字">
          <el-input
            v-model="searchForm.keyword"
            placeholder="用户名/昵称/邮箱/手机号"
            clearable
            @clear="handleSearch"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部" clearable style="width: 120px">
            <el-option label="正常" value="active" />
            <el-option label="停用" value="inactive" />
            <el-option label="锁定" value="locked" />
          </el-select>
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="searchForm.roleId" placeholder="全部" clearable style="width: 150px">
            <el-option
              v-for="role in roles"
              :key="role.id"
              :label="role.name"
              :value="role.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作栏 -->
    <div class="tech-card toolbar">
      <div>
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增用户</el-button>
        <el-button
          type="danger"
          :icon="Delete"
          :disabled="selectedUsers.length === 0"
          @click="handleBatchDelete"
        >
          批量删除
        </el-button>
        <el-button :icon="Download" @click="handleExport">导出</el-button>
      </div>
      <div>
        <el-tooltip content="刷新">
          <el-button :icon="Refresh" circle @click="loadUsers" />
        </el-tooltip>
      </div>
    </div>

    <!-- 用户列表 -->
    <div class="tech-card">
      <el-table
        v-loading="loading"
        :data="users"
        @selection-change="handleSelectionChange"
        stripe
        style="width: 100%"
        :scrollbar-always-on="true"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column prop="username" label="用户名" min-width="100" show-overflow-tooltip />
        <el-table-column prop="nickname" label="昵称" min-width="90" show-overflow-tooltip />
        <el-table-column label="头像" width="70" align="center">
          <template #default="{ row }">
            <el-avatar :src="row.avatar" :size="36" />
          </template>
        </el-table-column>
        <el-table-column prop="email" label="邮箱" min-width="150" show-overflow-tooltip />
        <el-table-column prop="phone" label="手机号" min-width="110" show-overflow-tooltip />
        <el-table-column label="角色" min-width="90">
          <template #default="{ row }">
            <el-tag v-if="row.roleName" size="small">{{ row.roleName }}</el-tag>
            <span v-else class="text-muted">-</span>
          </template>
        </el-table-column>
        <el-table-column label="部门" min-width="90" show-overflow-tooltip>
          <template #default="{ row }">
            {{ row.department || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="最后登录" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <div v-if="row.lastLoginTime">
              <div>{{ formatDate(row.lastLoginTime) }}</div>
              <el-text type="info" size="small">{{ row.lastLoginIp }}</el-text>
            </div>
            <span v-else class="text-muted">-</span>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right" class-name="action-column">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button link type="warning" size="small" @click="handleResetPassword(row)">
              重置
            </el-button>
            <el-dropdown @command="(cmd) => handleMoreAction(cmd, row)">
              <el-button link type="primary" size="small">
                更多<el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="role" :icon="UserFilled">
                    分配角色
                  </el-dropdown-item>
                  <el-dropdown-item
                    command="status"
                    :icon="Switch"
                    v-if="row.status !== 'locked'"
                  >
                    {{ row.status === 'active' ? '停用' : '启用' }}
                  </el-dropdown-item>
                  <el-dropdown-item command="unlock" :icon="Unlock" v-if="row.status === 'locked'">
                    解锁
                  </el-dropdown-item>
                  <el-dropdown-item command="delete" :icon="Delete" divided>
                    删除
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="loadUsers"
          @size-change="loadUsers"
        />
      </div>
    </div>

    <!-- 用户表单对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="700px"
      destroy-on-close
    >
      <el-form :model="userForm" :rules="userRules" ref="formRef" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="用户名" prop="username">
              <el-input v-model="userForm.username" placeholder="请输入用户名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="昵称" prop="nickname">
              <el-input v-model="userForm.nickname" placeholder="请输入昵称" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20" v-if="!currentUser">
          <el-col :span="12">
            <el-form-item label="密码" prop="password">
              <el-input
                v-model="userForm.password"
                type="password"
                placeholder="请输入密码"
                show-password
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input
                v-model="userForm.confirmPassword"
                type="password"
                placeholder="请再次输入密码"
                show-password
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="userForm.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="userForm.phone" placeholder="请输入手机号" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="性别" prop="gender">
              <el-radio-group v-model="userForm.gender">
                <el-radio value="male">男</el-radio>
                <el-radio value="female">女</el-radio>
                <el-radio value="other">保密</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="userForm.status">
                <el-radio value="active">正常</el-radio>
                <el-radio value="inactive">停用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="部门" prop="department">
              <el-input v-model="userForm.department" placeholder="请输入部门" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="职位" prop="position">
              <el-input v-model="userForm.position" placeholder="请输入职位" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="角色" prop="roleId">
          <el-select v-model="userForm.roleId" placeholder="请选择角色" style="width: 100%">
            <el-option
              v-for="role in roles"
              :key="role.id"
              :label="role.name"
              :value="role.id"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="userForm.remark"
            type="textarea"
            :rows="3"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
          确定
        </el-button>
      </template>
    </el-dialog>

    <!-- 分配角色对话框 -->
    <el-dialog v-model="roleDialogVisible" title="分配角色" width="500px">
      <el-form label-width="80px">
        <el-form-item label="选择角色">
          <el-select v-model="selectedRoleIds" multiple placeholder="请选择角色" style="width: 100%">
            <el-option
              v-for="role in roles"
              :key="role.id"
              :label="role.name"
              :value="role.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="roleDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleAssignRoles">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Search,
  Refresh,
  Plus,
  Delete,
  Download,
  ArrowDown,
  UserFilled,
  Switch,
  Unlock,
} from '@element-plus/icons-vue'
import {
  getUserList,
  createUser,
  updateUser,
  deleteUser,
  batchDeleteUsers,
  resetPassword,
  assignRoles,
  updateUserStatus,
  exportUsers,
} from '@/api/user'
import { getAllRoles } from '@/api/role'
import { formatDate } from '@/utils/date'
import type { User, Role } from '@/types'
import type { FormInstance, FormRules } from 'element-plus'

const loading = ref(false)
const users = ref<User[]>([])
const roles = ref<Role[]>([])
const selectedUsers = ref<User[]>([])

const searchForm = reactive({
  keyword: '',
  status: '',
  roleId: '',
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
})

const dialogVisible = ref(false)
const dialogTitle = ref('新增用户')
const formRef = ref<FormInstance>()
const submitLoading = ref(false)
const currentUser = ref<User | null>(null)

const userForm = reactive({
  username: '',
  nickname: '',
  password: '',
  confirmPassword: '',
  email: '',
  phone: '',
  gender: 'other' as 'male' | 'female' | 'other',
  status: 'active' as 'active' | 'inactive',
  department: '',
  position: '',
  roleId: '',
  remark: '',
})

const validatePass = (_rule: any, value: any, callback: any) => {
  if (!currentUser.value && value === '') {
    callback(new Error('请输入密码'))
  } else if (value.length < 6) {
    callback(new Error('密码长度不能小于6位'))
  } else {
    callback()
  }
}

const validatePass2 = (_rule: any, value: any, callback: any) => {
  if (!currentUser.value && value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== userForm.password) {
    callback(new Error('两次输入密码不一致'))
  } else {
    callback()
  }
}

const userRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在3到20个字符', trigger: 'blur' },
  ],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  password: [{ validator: validatePass, trigger: 'blur' }],
  confirmPassword: [{ validator: validatePass2, trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' },
  ],
  roleId: [{ required: true, message: '请选择角色', trigger: 'change' }],
}

const roleDialogVisible = ref(false)
const selectedRoleIds = ref<string[]>([])
const assignRoleUser = ref<User | null>(null)

onMounted(() => {
  loadUsers()
  loadRoles()
})

async function loadUsers() {
  loading.value = true
  try {
    const res = await getUserList({
      page: pagination.page,
      pageSize: pagination.pageSize,
      ...searchForm,
    })
    users.value = res.data.list
    pagination.total = res.data.total
  } catch (error) {
    ElMessage.error('加载用户列表失败')
  } finally {
    loading.value = false
  }
}

async function loadRoles() {
  try {
    const res = await getAllRoles()
    roles.value = res.data
  } catch (error) {
    console.error('加载角色列表失败:', error)
  }
}

function handleSearch() {
  pagination.page = 1
  loadUsers()
}

function handleReset() {
  searchForm.keyword = ''
  searchForm.status = ''
  searchForm.roleId = ''
  handleSearch()
}

function handleAdd() {
  dialogTitle.value = '新增用户'
  currentUser.value = null
  Object.assign(userForm, {
    username: '',
    nickname: '',
    password: '',
    confirmPassword: '',
    email: '',
    phone: '',
    gender: 'other',
    status: 'active',
    department: '',
    position: '',
    roleId: '',
    remark: '',
  })
  dialogVisible.value = true
}

function handleEdit(user: User) {
  dialogTitle.value = '编辑用户'
  currentUser.value = user
  Object.assign(userForm, {
    username: user.username,
    nickname: user.nickname,
    email: user.email,
    phone: user.phone,
    gender: user.gender || 'other',
    status: user.status,
    department: user.department || '',
    position: user.position || '',
    roleId: user.roleId || '',
    remark: user.remark || '',
  })
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return

  try {
    await formRef.value.validate()

    submitLoading.value = true

    if (currentUser.value) {
      await updateUser(currentUser.value.id, userForm)
      ElMessage.success('更新成功')
    } else {
      await createUser(userForm)
      ElMessage.success('创建成功')
    }

    dialogVisible.value = false
    loadUsers()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '操作失败')
    }
  } finally {
    submitLoading.value = false
  }
}

function handleSelectionChange(selection: User[]) {
  selectedUsers.value = selection
}

async function handleBatchDelete() {
  try {
    await ElMessageBox.confirm(
      `确定要删除选中的 ${selectedUsers.value.length} 个用户吗？`,
      '批量删除',
      {
        type: 'warning',
        confirmButtonText: '确定删除',
        cancelButtonText: '取消',
      }
    )

    const ids = selectedUsers.value.map(u => u.id)
    await batchDeleteUsers(ids)
    ElMessage.success('批量删除成功')
    loadUsers()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('批量删除失败')
    }
  }
}

async function handleResetPassword(user: User) {
  try {
    const { value } = await ElMessageBox.prompt('请输入新密码', '重置密码', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputPattern: /^.{6,}$/,
      inputErrorMessage: '密码长度不能小于6位',
      inputType: 'password',
    })

    await resetPassword(user.id, value)
    ElMessage.success('密码重置成功')
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('密码重置失败')
    }
  }
}

function handleMoreAction(command: string, user: User) {
  switch (command) {
    case 'role':
      assignRoleUser.value = user
      selectedRoleIds.value = user.roleId ? [user.roleId] : []
      roleDialogVisible.value = true
      break
    case 'status':
      handleToggleStatus(user)
      break
    case 'unlock':
      handleUnlock(user)
      break
    case 'delete':
      handleDelete(user)
      break
  }
}

async function handleToggleStatus(user: User) {
  const newStatus = user.status === 'active' ? 'inactive' : 'active'
  const text = newStatus === 'active' ? '启用' : '停用'

  try {
    await ElMessageBox.confirm(`确定要${text}该用户吗？`, '提示', {
      type: 'warning',
    })

    await updateUserStatus(user.id, newStatus)
    ElMessage.success(`${text}成功`)
    loadUsers()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(`${text}失败`)
    }
  }
}

async function handleUnlock(user: User) {
  try {
    await ElMessageBox.confirm('确定要解锁该用户吗？', '提示', {
      type: 'warning',
    })

    await updateUserStatus(user.id, 'active')
    ElMessage.success('解锁成功')
    loadUsers()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('解锁失败')
    }
  }
}

async function handleDelete(user: User) {
  try {
    await ElMessageBox.confirm(`确定要删除用户"${user.username}"吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
    })

    await deleteUser(user.id)
    ElMessage.success('删除成功')
    loadUsers()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

async function handleAssignRoles() {
  if (!assignRoleUser.value) return

  try {
    await assignRoles(assignRoleUser.value.id, selectedRoleIds.value)
    ElMessage.success('角色分配成功')
    roleDialogVisible.value = false
    loadUsers()
  } catch (error) {
    ElMessage.error('角色分配失败')
  }
}

async function handleExport() {
  try {
    await exportUsers({
      page: pagination.page,
      pageSize: pagination.pageSize,
      ...searchForm
    })
    ElMessage.success('导出成功')
  } catch (error) {
    ElMessage.error('导出失败')
  }
}

function getStatusType(status: string) {
  const types: Record<string, any> = {
    active: 'success',
    inactive: 'danger',
    locked: 'warning',
  }
  return types[status] || 'info'
}

function getStatusText(status: string) {
  const texts: Record<string, string> = {
    active: '正常',
    inactive: '停用',
    locked: '锁定',
  }
  return texts[status] || status
}
</script>

<style lang="scss" scoped>
.user-page {
  .search-bar {
    padding: 20px;
    margin-bottom: 20px;
  }

  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    margin-bottom: 20px;
  }

  .pagination {
    display: flex;
    justify-content: flex-end;
    padding: 20px;
  }

  .text-muted {
    color: var(--el-text-color-placeholder);
  }

  // 修复固定列背景覆盖问题
  :deep(.el-table) {
    // 固定列需要有背景色
    .el-table-fixed-column--right {
      background-color: var(--el-bg-color);
      
      // 添加阴影分隔效果
      &.is-first-column::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 10px;
        pointer-events: none;
        box-shadow: inset 10px 0 10px -10px rgba(0, 0, 0, 0.12);
      }
    }

    // 条纹行的固定列背景
    .el-table__row--striped td.el-table-fixed-column--right {
      background-color: var(--el-fill-color-lighter);
    }

    // 悬浮行的固定列背景
    .el-table__row:hover td.el-table-fixed-column--right {
      background-color: var(--el-fill-color-light);
    }

    // 表头固定列背景
    .el-table__header th.el-table-fixed-column--right {
      background-color: var(--el-fill-color-light);
    }

    // 操作列按钮间距
    .action-column {
      .el-button {
        padding: 4px 8px;
        
        & + .el-button {
          margin-left: 4px;
        }
      }
      
      .el-dropdown {
        margin-left: 4px;
        
        .el-button {
          padding: 4px 8px;
        }
      }
    }
  }
}
</style>
