<template>
  <div class="dict-page">
    <el-row :gutter="20">
      <!-- 左侧：字典类型 -->
      <el-col :span="8">
        <div class="tech-card">
          <div class="card-header">
            <h3>字典类型</h3>
            <el-button type="primary" :icon="Plus" size="small" @click="handleAddType">
              新增
            </el-button>
          </div>

          <el-table
            v-loading="typeLoading"
            :data="dictTypes"
            highlight-current-row
            @current-change="handleTypeChange"
            height="calc(100vh - 260px)"
          >
            <el-table-column prop="name" label="名称" min-width="120" />
            <el-table-column prop="code" label="编码" width="120" />
            <el-table-column label="操作" width="120">
              <template #default="{ row }">
                <el-space>
                  <el-button link type="warning" :icon="Edit" @click.stop="handleEditType(row)">
                    编辑
                  </el-button>
                  <el-button link type="danger" :icon="Delete" @click.stop="handleDeleteType(row)">
                    删除
                  </el-button>
                </el-space>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination">
            <el-pagination
              v-model:current-page="typePagination.page"
              v-model:page-size="typePagination.pageSize"
              :total="typePagination.total"
              :page-sizes="[10, 20, 50]"
              layout="total, prev, pager, next"
              small
              @current-change="loadDictTypes"
              @size-change="loadDictTypes"
            />
          </div>
        </div>
      </el-col>

      <!-- 右侧：字典数据 -->
      <el-col :span="16">
        <div class="tech-card">
          <div class="card-header">
            <h3>字典数据</h3>
            <el-space>
              <el-button
                type="primary"
                :icon="Plus"
                size="small"
                @click="handleAddData"
                :disabled="!currentType"
              >
                新增
              </el-button>
              <el-button :icon="Refresh" size="small" @click="handleRefreshCache">
                刷新缓存
              </el-button>
            </el-space>
          </div>

          <el-empty v-if="!currentType" description="请先选择字典类型" />

          <div v-else>
            <el-table
              v-loading="dataLoading"
              :data="dictData"
              height="calc(100vh - 260px)"
            >
              <el-table-column prop="label" label="标签" width="150" />
              <el-table-column prop="value" label="键值" width="150" />
              <el-table-column label="状态" width="100">
                <template #default="{ row }">
                  <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
                    {{ row.status === 'active' ? '正常' : '停用' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="默认" width="80">
                <template #default="{ row }">
                  <el-tag v-if="row.isDefault" type="primary">是</el-tag>
                  <span v-else>-</span>
                </template>
              </el-table-column>
              <el-table-column prop="sort" label="排序" width="80" />
              <el-table-column prop="remark" label="备注" min-width="200" show-overflow-tooltip />
              <el-table-column label="操作" width="160" fixed="right">
                <template #default="{ row }">
                  <el-space>
                    <el-button link type="warning" :icon="Edit" @click="handleEditData(row)">
                      编辑
                    </el-button>
                    <el-button link type="danger" :icon="Delete" @click="handleDeleteData(row)">
                      删除
                    </el-button>
                  </el-space>
                </template>
              </el-table-column>
            </el-table>

            <div class="pagination">
              <el-pagination
                v-model:current-page="dataPagination.page"
                v-model:page-size="dataPagination.pageSize"
                :total="dataPagination.total"
                :page-sizes="[10, 20, 50, 100]"
                layout="total, sizes, prev, pager, next"
                @current-change="loadDictData"
                @size-change="loadDictData"
              />
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 字典类型表单对话框 -->
    <el-dialog
      v-model="typeDialogVisible"
      :title="typeDialogTitle"
      width="600px"
      destroy-on-close
    >
      <el-form :model="typeForm" :rules="typeRules" ref="typeFormRef" label-width="100px">
        <el-form-item label="类型名称" prop="name">
          <el-input v-model="typeForm.name" placeholder="请输入类型名称" />
        </el-form-item>
        <el-form-item label="类型编码" prop="code">
          <el-input v-model="typeForm.code" placeholder="请输入类型编码（英文）" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="typeForm.sort" :min="0" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="typeForm.status">
            <el-radio value="active">正常</el-radio>
            <el-radio value="inactive">停用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="typeForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="typeDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="typeSubmitLoading" @click="handleSubmitType">
          确定
        </el-button>
      </template>
    </el-dialog>

    <!-- 字典数据表单对话框 -->
    <el-dialog
      v-model="dataDialogVisible"
      :title="dataDialogTitle"
      width="600px"
      destroy-on-close
    >
      <el-form :model="dataForm" :rules="dataRules" ref="dataFormRef" label-width="100px">
        <el-form-item label="数据标签" prop="label">
          <el-input v-model="dataForm.label" placeholder="请输入标签" />
        </el-form-item>
        <el-form-item label="数据键值" prop="value">
          <el-input v-model="dataForm.value" placeholder="请输入键值" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="dataForm.sort" :min="0" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="dataForm.status">
            <el-radio value="active">正常</el-radio>
            <el-radio value="inactive">停用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否默认" prop="isDefault">
          <el-switch v-model="dataForm.isDefault" />
        </el-form-item>
        <el-form-item label="CSS类" prop="cssClass">
          <el-input v-model="dataForm.cssClass" placeholder="请输入CSS类名" />
        </el-form-item>
        <el-form-item label="列表类" prop="listClass">
          <el-input v-model="dataForm.listClass" placeholder="请输入列表类名" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="dataForm.remark"
            type="textarea"
            :rows="3"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dataDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="dataSubmitLoading" @click="handleSubmitData">
          确定
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Edit, Delete, Refresh } from '@element-plus/icons-vue'
import {
  getDictTypeList,
  createDictType,
  updateDictType,
  deleteDictType,
  getDictDataList,
  createDictData,
  updateDictData,
  deleteDictData,
  refreshDictCache,
} from '@/api/dict'
import type { DictType, DictData } from '@/types'
import type { FormInstance, FormRules } from 'element-plus'

const typeLoading = ref(false)
const dataLoading = ref(false)
const dictTypes = ref<DictType[]>([])
const dictData = ref<DictData[]>([])
const currentType = ref<DictType | null>(null)

const typePagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
})

const dataPagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
})

// 字典类型表单
const typeDialogVisible = ref(false)
const typeDialogTitle = ref('新增字典类型')
const typeFormRef = ref<FormInstance>()
const typeSubmitLoading = ref(false)
const currentEditType = ref<DictType | null>(null)

const typeForm = reactive({
  name: '',
  code: '',
  description: '',
  status: 'active' as 'active' | 'inactive',
  sort: 0,
})

const typeRules: FormRules = {
  name: [{ required: true, message: '请输入类型名称', trigger: 'blur' }],
  code: [
    { required: true, message: '请输入类型编码', trigger: 'blur' },
    { pattern: /^[a-zA-Z_]+$/, message: '编码只能包含字母和下划线', trigger: 'blur' },
  ],
}

// 字典数据表单
const dataDialogVisible = ref(false)
const dataDialogTitle = ref('新增字典数据')
const dataFormRef = ref<FormInstance>()
const dataSubmitLoading = ref(false)
const currentEditData = ref<DictData | null>(null)

const dataForm = reactive({
  label: '',
  value: '',
  sort: 0,
  status: 'active' as 'active' | 'inactive',
  isDefault: false,
  cssClass: '',
  listClass: '',
  remark: '',
})

const dataRules: FormRules = {
  label: [{ required: true, message: '请输入标签', trigger: 'blur' }],
  value: [{ required: true, message: '请输入键值', trigger: 'blur' }],
}

onMounted(() => {
  loadDictTypes()
})

async function loadDictTypes() {
  typeLoading.value = true
  try {
    const res = await getDictTypeList({
      page: typePagination.page,
      pageSize: typePagination.pageSize,
    })
    dictTypes.value = res.data.list
    typePagination.total = res.data.total
  } catch (error) {
    ElMessage.error('加载字典类型失败')
  } finally {
    typeLoading.value = false
  }
}

async function loadDictData() {
  if (!currentType.value) return

  dataLoading.value = true
  try {
    const res = await getDictDataList({
      page: dataPagination.page,
      pageSize: dataPagination.pageSize,
      typeId: currentType.value.id,
    })
    dictData.value = res.data.list
    dataPagination.total = res.data.total
  } catch (error) {
    ElMessage.error('加载字典数据失败')
  } finally {
    dataLoading.value = false
  }
}

function handleTypeChange(row: DictType | null) {
  currentType.value = row
  dataPagination.page = 1
  if (row) {
    loadDictData()
  } else {
    dictData.value = []
  }
}

function handleAddType() {
  typeDialogTitle.value = '新增字典类型'
  currentEditType.value = null
  Object.assign(typeForm, {
    name: '',
    code: '',
    description: '',
    status: 'active',
    sort: 0,
  })
  typeDialogVisible.value = true
}

function handleEditType(type: DictType) {
  typeDialogTitle.value = '编辑字典类型'
  currentEditType.value = type
  Object.assign(typeForm, {
    name: type.name,
    code: type.code,
    description: type.description,
    status: type.status,
    sort: type.sort || 0,
  })
  typeDialogVisible.value = true
}

async function handleSubmitType() {
  if (!typeFormRef.value) return

  try {
    await typeFormRef.value.validate()

    typeSubmitLoading.value = true

    if (currentEditType.value) {
      await updateDictType(currentEditType.value.id, typeForm)
      ElMessage.success('更新成功')
    } else {
      await createDictType(typeForm)
      ElMessage.success('创建成功')
    }

    typeDialogVisible.value = false
    loadDictTypes()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '操作失败')
    }
  } finally {
    typeSubmitLoading.value = false
  }
}

async function handleDeleteType(type: DictType) {
  try {
    await ElMessageBox.confirm(`确定要删除字典类型"${type.name}"吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
    })

    await deleteDictType(type.id)
    ElMessage.success('删除成功')
    if (currentType.value?.id === type.id) {
      currentType.value = null
      dictData.value = []
    }
    loadDictTypes()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

function handleAddData() {
  if (!currentType.value) return

  dataDialogTitle.value = '新增字典数据'
  currentEditData.value = null
  Object.assign(dataForm, {
    label: '',
    value: '',
    sort: 0,
    status: 'active',
    isDefault: false,
    cssClass: '',
    listClass: '',
    remark: '',
  })
  dataDialogVisible.value = true
}

function handleEditData(data: DictData) {
  dataDialogTitle.value = '编辑字典数据'
  currentEditData.value = data
  Object.assign(dataForm, {
    label: data.label,
    value: data.value,
    sort: data.sort || 0,
    status: data.status,
    isDefault: data.isDefault || false,
    cssClass: data.cssClass || '',
    listClass: data.listClass || '',
    remark: data.remark || '',
  })
  dataDialogVisible.value = true
}

async function handleSubmitData() {
  if (!dataFormRef.value || !currentType.value) return

  try {
    await dataFormRef.value.validate()

    dataSubmitLoading.value = true

    const submitData: any = {
      ...dataForm,
      typeId: currentType.value.id,
      typeCode: currentType.value.code,
    }

    if (currentEditData.value) {
      await updateDictData(currentEditData.value.id, submitData)
      ElMessage.success('更新成功')
    } else {
      await createDictData(submitData)
      ElMessage.success('创建成功')
    }

    dataDialogVisible.value = false
    loadDictData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '操作失败')
    }
  } finally {
    dataSubmitLoading.value = false
  }
}

async function handleDeleteData(data: DictData) {
  try {
    await ElMessageBox.confirm(`确定要删除字典数据"${data.label}"吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
    })

    await deleteDictData(data.id)
    ElMessage.success('删除成功')
    loadDictData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

async function handleRefreshCache() {
  try {
    await refreshDictCache()
    ElMessage.success('缓存刷新成功')
  } catch (error) {
    ElMessage.error('缓存刷新失败')
  }
}
</script>

<style lang="scss" scoped>
.dict-page {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border-color);

    h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
    }
  }

  .pagination {
    display: flex;
    justify-content: flex-end;
    padding: 16px 20px;
    border-top: 1px solid var(--border-color);
  }
}
</style>

