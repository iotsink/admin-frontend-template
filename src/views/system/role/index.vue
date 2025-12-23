<template>
  <div class="role-page">
    <!-- 搜索栏 -->
    <div class="tech-card search-bar">
      <el-form :inline="true" :model="searchForm">
        <el-form-item label="关键字">
          <el-input
            v-model="searchForm.keyword"
            placeholder="角色名称/编码"
            clearable
            @clear="handleSearch"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部" clearable style="width: 120px">
            <el-option label="正常" value="active" />
            <el-option label="停用" value="inactive" />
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增角色</el-button>
      </div>
      <div>
        <el-tooltip content="刷新">
          <el-button :icon="Refresh" circle @click="loadRoles" />
        </el-tooltip>
      </div>
    </div>

    <!-- 角色列表 -->
    <div class="tech-card">
      <el-table v-loading="loading" :data="roles" stripe style="width: 100%">
        <el-table-column prop="name" label="角色名称" width="150" />
        <el-table-column prop="code" label="角色编码" width="180" />
        <el-table-column prop="description" label="描述" min-width="200" />
        <el-table-column label="用户数" width="100">
          <template #default="{ row }">
            <el-text type="primary">{{ row.userCount || 0 }}</el-text>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
              {{ row.status === 'active' ? '正常' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column label="创建时间" width="160">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="{ row }">
            <el-space>
              <el-button link type="primary" :icon="Key" @click="handleSetPermissions(row)">
                权限配置
              </el-button>
              <el-button link type="warning" :icon="Edit" @click="handleEdit(row)">
                编辑
              </el-button>
              <el-dropdown @command="(cmd) => handleMoreAction(cmd, row)">
                <el-button link type="primary">
                  更多<el-icon class="el-icon--right"><ArrowDown /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item command="copy" :icon="CopyDocument">
                      复制角色
                    </el-dropdown-item>
                    <el-dropdown-item command="status" :icon="Switch">
                      {{ row.status === 'active' ? '停用' : '启用' }}
                    </el-dropdown-item>
                    <el-dropdown-item
                      command="delete"
                      :icon="Delete"
                      divided
                      :disabled="row.userCount > 0"
                    >
                      删除
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </el-space>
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
          @current-change="loadRoles"
          @size-change="loadRoles"
        />
      </div>
    </div>

    <!-- 角色表单对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
      destroy-on-close
    >
      <el-form :model="roleForm" :rules="roleRules" ref="formRef" label-width="100px">
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="roleForm.name" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色编码" prop="code">
          <el-input v-model="roleForm.code" placeholder="请输入角色编码（英文）" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="roleForm.sort" :min="0" :max="9999" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="roleForm.status">
            <el-radio value="active">正常</el-radio>
            <el-radio value="inactive">停用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="roleForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入角色描述"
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

    <!-- 权限配置对话框 -->
    <el-dialog v-model="permissionDialogVisible" title="权限配置" width="700px">
      <div v-loading="permissionLoading">
        <el-alert
          title="提示"
          type="info"
          description="勾选后，该角色将拥有对应的菜单和功能权限"
          :closable="false"
          style="margin-bottom: 16px"
        />
        <el-tree
          ref="permissionTreeRef"
          :data="permissionTree"
          :props="{ label: 'name', children: 'children' }"
          node-key="id"
          show-checkbox
          default-expand-all
          :default-checked-keys="checkedPermissionIds"
        >
          <template #default="{ data }">
            <span class="custom-tree-node">
              <el-icon v-if="data.icon">
                <component :is="data.icon" />
              </el-icon>
              <span>{{ data.name }}</span>
              <el-tag v-if="data.type" size="small" :type="getPermissionTypeTag(data.type)" style="margin-left: 8px">
                {{ getPermissionTypeText(data.type) }}
              </el-tag>
            </span>
          </template>
        </el-tree>
      </div>
      <template #footer>
        <el-button @click="permissionDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSavePermissions">保存</el-button>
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
  Key,
  Edit,
  ArrowDown,
  CopyDocument,
  Switch,
  Delete,
} from '@element-plus/icons-vue'
import {
  getRoleList,
  createRole,
  updateRole,
  deleteRole,
  updateRoleStatus,
  copyRole,
  assignPermissions,
  getRolePermissions,
} from '@/api/role'
import { getPermissionTree } from '@/api/permission'
import { formatDate } from '@/utils/date'
import type { Role, Permission } from '@/types'
import type { FormInstance, FormRules } from 'element-plus'

const loading = ref(false)
const roles = ref<Role[]>([])

const searchForm = reactive({
  keyword: '',
  status: '',
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
})

const dialogVisible = ref(false)
const dialogTitle = ref('新增角色')
const formRef = ref<FormInstance>()
const submitLoading = ref(false)
const currentRole = ref<Role | null>(null)

const roleForm = reactive({
  name: '',
  code: '',
  description: '',
  status: 'active' as 'active' | 'inactive',
  sort: 0,
})

const roleRules: FormRules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [
    { required: true, message: '请输入角色编码', trigger: 'blur' },
    { pattern: /^[a-zA-Z_]+$/, message: '角色编码只能包含字母和下划线', trigger: 'blur' },
  ],
}

const permissionDialogVisible = ref(false)
const permissionLoading = ref(false)
const permissionTree = ref<Permission[]>([])
const permissionTreeRef = ref()
const checkedPermissionIds = ref<string[]>([])
const currentPermissionRole = ref<Role | null>(null)

onMounted(() => {
  loadRoles()
})

async function loadRoles() {
  loading.value = true
  try {
    const res = await getRoleList({
      page: pagination.page,
      pageSize: pagination.pageSize,
      ...searchForm,
    })
    roles.value = res.data.list
    pagination.total = res.data.total
  } catch (error) {
    ElMessage.error('加载角色列表失败')
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  pagination.page = 1
  loadRoles()
}

function handleReset() {
  searchForm.keyword = ''
  searchForm.status = ''
  handleSearch()
}

function handleAdd() {
  dialogTitle.value = '新增角色'
  currentRole.value = null
  Object.assign(roleForm, {
    name: '',
    code: '',
    description: '',
    status: 'active',
    sort: 0,
  })
  dialogVisible.value = true
}

function handleEdit(role: Role) {
  dialogTitle.value = '编辑角色'
  currentRole.value = role
  Object.assign(roleForm, {
    name: role.name,
    code: role.code,
    description: role.description,
    status: role.status,
    sort: role.sort || 0,
  })
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return

  try {
    await formRef.value.validate()

    submitLoading.value = true

    if (currentRole.value) {
      await updateRole(currentRole.value.id, roleForm)
      ElMessage.success('更新成功')
    } else {
      await createRole(roleForm)
      ElMessage.success('创建成功')
    }

    dialogVisible.value = false
    loadRoles()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '操作失败')
    }
  } finally {
    submitLoading.value = false
  }
}

async function handleSetPermissions(role: Role) {
  currentPermissionRole.value = role
  permissionDialogVisible.value = true
  permissionLoading.value = true

  try {
    // 加载权限树
    const treeRes = await getPermissionTree()
    permissionTree.value = treeRes.data

    // 加载角色已有权限
    const permRes = await getRolePermissions(role.id)
    checkedPermissionIds.value = permRes.data.map((p: any) => p.id || p)
  } catch (error) {
    ElMessage.error('加载权限数据失败')
  } finally {
    permissionLoading.value = false
  }
}

async function handleSavePermissions() {
  if (!currentPermissionRole.value || !permissionTreeRef.value) return

  try {
    const checkedKeys = permissionTreeRef.value.getCheckedKeys()
    const halfCheckedKeys = permissionTreeRef.value.getHalfCheckedKeys()
    const allKeys = [...checkedKeys, ...halfCheckedKeys]

    await assignPermissions(currentPermissionRole.value.id, allKeys)
    ElMessage.success('权限配置成功')
    permissionDialogVisible.value = false
    loadRoles()
  } catch (error) {
    ElMessage.error('权限配置失败')
  }
}

function handleMoreAction(command: string, role: Role) {
  switch (command) {
    case 'copy':
      handleCopy(role)
      break
    case 'status':
      handleToggleStatus(role)
      break
    case 'delete':
      handleDelete(role)
      break
  }
}

async function handleCopy(role: Role) {
  try {
    const { value } = await ElMessageBox.prompt('请输入新角色名称', '复制角色', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputValue: `${role.name}_副本`,
      inputPattern: /.+/,
      inputErrorMessage: '请输入角色名称',
    })

    await copyRole(role.id, value)
    ElMessage.success('复制成功')
    loadRoles()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('复制失败')
    }
  }
}

async function handleToggleStatus(role: Role) {
  const newStatus = role.status === 'active' ? 'inactive' : 'active'
  const text = newStatus === 'active' ? '启用' : '停用'

  try {
    await ElMessageBox.confirm(`确定要${text}该角色吗？`, '提示', {
      type: 'warning',
    })

    await updateRoleStatus(role.id, newStatus)
    ElMessage.success(`${text}成功`)
    loadRoles()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(`${text}失败`)
    }
  }
}

async function handleDelete(role: Role) {
  try {
    await ElMessageBox.confirm(`确定要删除角色"${role.name}"吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
    })

    await deleteRole(role.id)
    ElMessage.success('删除成功')
    loadRoles()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
    }
  }
}

function getPermissionTypeTag(type: string) {
  const types: Record<string, any> = {
    menu: '',
    button: 'warning',
    api: 'info',
  }
  return types[type] || ''
}

function getPermissionTypeText(type: string) {
  const texts: Record<string, string> = {
    menu: '菜单',
    button: '按钮',
    api: 'API',
  }
  return texts[type] || type
}
</script>

<style lang="scss" scoped>
.role-page {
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

  .custom-tree-node {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}
</style>

