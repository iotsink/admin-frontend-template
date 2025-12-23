<template>
  <div class="permission-page">
    <!-- 操作栏 -->
    <div class="tech-card toolbar">
      <div>
        <el-button type="primary" :icon="Plus" @click="handleAdd(null)">新增权限</el-button>
        <el-button :icon="Refresh" @click="loadPermissions">刷新</el-button>
      </div>
      <div>
        <el-space>
          <span>展开/折叠：</span>
          <el-switch
            v-model="expandAll"
            @change="handleExpandChange as any"
            active-text="全部展开"
            inactive-text="全部折叠"
          />
        </el-space>
      </div>
    </div>

    <!-- 权限树表格 -->
    <div class="tech-card">
      <el-table
        v-loading="loading"
        :data="permissions"
        row-key="id"
        :tree-props="{ children: 'children' }"
        :default-expand-all="expandAll"
        stripe
      >
        <el-table-column label="权限名称" min-width="200">
          <template #default="{ row }">
            <el-space>
              <el-icon v-if="row.icon">
                <component :is="row.icon" />
              </el-icon>
              <span>{{ row.name }}</span>
            </el-space>
          </template>
        </el-table-column>
        <el-table-column prop="code" label="权限编码" width="200" />
        <el-table-column label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getTypeTag(row.type)">
              {{ getTypeText(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="path" label="路由路径" width="200" />
        <el-table-column prop="component" label="组件路径" width="200" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
              {{ row.status === 'active' ? '正常' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column label="操作" width="260" fixed="right">
          <template #default="{ row }">
            <el-space>
              <el-button link type="primary" :icon="Plus" @click="handleAdd(row)">
                添加子权限
              </el-button>
              <el-button link type="warning" :icon="Edit" @click="handleEdit(row)">
                编辑
              </el-button>
              <el-button
                link
                type="danger"
                :icon="Delete"
                @click="handleDelete(row)"
                :disabled="row.children && row.children.length > 0"
              >
                删除
              </el-button>
            </el-space>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 权限表单对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="700px"
      destroy-on-close
    >
      <el-form :model="permissionForm" :rules="permissionRules" ref="formRef" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="权限名称" prop="name">
              <el-input v-model="permissionForm.name" placeholder="请输入权限名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="权限编码" prop="code">
              <el-input v-model="permissionForm.code" placeholder="如：user:create" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="权限类型" prop="type">
              <el-select v-model="permissionForm.type" placeholder="请选择" style="width: 100%">
                <el-option label="菜单" value="menu" />
                <el-option label="按钮" value="button" />
                <el-option label="API" value="api" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="permissionForm.status">
                <el-radio value="active">正常</el-radio>
                <el-radio value="inactive">停用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20" v-if="permissionForm.type === 'menu'">
          <el-col :span="12">
            <el-form-item label="路由路径" prop="path">
              <el-input v-model="permissionForm.path" placeholder="/system/user" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="组件路径" prop="component">
              <el-input v-model="permissionForm.component" placeholder="system/user" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="图标" prop="icon" v-if="permissionForm.type === 'menu'">
              <el-input v-model="permissionForm.icon" placeholder="User" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="排序" prop="sort">
              <el-input-number v-model="permissionForm.sort" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="描述" prop="description">
          <el-input
            v-model="permissionForm.description"
            type="textarea"
            :rows="2"
            placeholder="请输入权限描述"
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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Refresh, Edit, Delete } from '@element-plus/icons-vue'
import {
  getPermissionTree,
  createPermission,
  updatePermission,
  deletePermission,
} from '@/api/permission'
import type { Permission } from '@/types'
import type { FormInstance, FormRules } from 'element-plus'

const loading = ref(false)
const permissions = ref<Permission[]>([])
const expandAll = ref(true)

const dialogVisible = ref(false)
const dialogTitle = ref('新增权限')
const formRef = ref<FormInstance>()
const submitLoading = ref(false)
const currentPermission = ref<Permission | null>(null)
const parentPermission = ref<Permission | null>(null)

const permissionForm = reactive({
  name: '',
  code: '',
  type: 'menu' as 'menu' | 'button' | 'api',
  path: '',
  icon: '',
  component: '',
  sort: 0,
  status: 'active' as 'active' | 'inactive',
  description: '',
})

const permissionRules: FormRules = {
  name: [{ required: true, message: '请输入权限名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入权限编码', trigger: 'blur' }],
  type: [{ required: true, message: '请选择权限类型', trigger: 'change' }],
}

onMounted(() => {
  loadPermissions()
})

async function loadPermissions() {
  loading.value = true
  try {
    const res = await getPermissionTree()
    permissions.value = res.data
  } catch (error) {
    ElMessage.error('加载权限列表失败')
  } finally {
    loading.value = false
  }
}

function handleExpandChange(val: boolean) {
  expandAll.value = val
}

function handleAdd(parent: Permission | null) {
  dialogTitle.value = parent ? '添加子权限' : '新增权限'
  currentPermission.value = null
  parentPermission.value = parent
  Object.assign(permissionForm, {
    name: '',
    code: '',
    type: 'menu',
    path: '',
    icon: '',
    component: '',
    sort: 0,
    status: 'active',
    description: '',
  })
  dialogVisible.value = true
}

function handleEdit(permission: Permission) {
  dialogTitle.value = '编辑权限'
  currentPermission.value = permission
  parentPermission.value = null
  Object.assign(permissionForm, {
    name: permission.name,
    code: permission.code,
    type: permission.type,
    path: permission.path || '',
    icon: permission.icon || '',
    component: permission.component || '',
    sort: permission.sort || 0,
    status: permission.status,
    description: permission.description || '',
  })
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return

  try {
    await formRef.value.validate()

    submitLoading.value = true

    const data: any = { ...permissionForm }
    if (parentPermission.value) {
      data.parentId = parentPermission.value.id
    }

    if (currentPermission.value) {
      await updatePermission(currentPermission.value.id, data)
      ElMessage.success('更新成功')
    } else {
      await createPermission(data)
      ElMessage.success('创建成功')
    }

    dialogVisible.value = false
    loadPermissions()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '操作失败')
    }
  } finally {
    submitLoading.value = false
  }
}

async function handleDelete(permission: Permission) {
  try {
    await ElMessageBox.confirm(`确定要删除权限"${permission.name}"吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
    })

    await deletePermission(permission.id)
    ElMessage.success('删除成功')
    loadPermissions()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
    }
  }
}

function getTypeTag(type: string) {
  const types: Record<string, any> = {
    menu: '',
    button: 'warning',
    api: 'info',
  }
  return types[type] || ''
}

function getTypeText(type: string) {
  const texts: Record<string, string> = {
    menu: '菜单',
    button: '按钮',
    api: 'API',
  }
  return texts[type] || type
}
</script>

<style lang="scss" scoped>
.permission-page {
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    margin-bottom: 20px;
  }
}
</style>

