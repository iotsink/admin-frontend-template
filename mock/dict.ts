import type { DictType, DictData } from '../src/types'

// 字典类型数据
let dictTypes: DictType[] = [
  {
    id: 'dict-type-1',
    name: '用户性别',
    code: 'user_gender',
    description: '用户性别字典',
    status: 'active',
    sort: 1,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-type-2',
    name: '用户状态',
    code: 'user_status',
    description: '用户状态字典',
    status: 'active',
    sort: 2,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-type-3',
    name: '设备状态',
    code: 'device_status',
    description: '设备状态字典',
    status: 'active',
    sort: 3,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-type-4',
    name: '通信协议',
    code: 'protocol',
    description: '设备通信协议',
    status: 'active',
    sort: 4,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-type-5',
    name: '网络类型',
    code: 'network_type',
    description: '设备网络类型',
    status: 'active',
    sort: 5,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
]

// 字典数据
let dictData: DictData[] = [
  // 用户性别
  {
    id: 'dict-data-1',
    typeId: 'dict-type-1',
    typeCode: 'user_gender',
    label: '男',
    value: 'male',
    sort: 1,
    status: 'active',
    isDefault: false,
    cssClass: 'primary',
    listClass: 'default',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-2',
    typeId: 'dict-type-1',
    typeCode: 'user_gender',
    label: '女',
    value: 'female',
    sort: 2,
    status: 'active',
    isDefault: false,
    cssClass: 'danger',
    listClass: 'default',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-3',
    typeId: 'dict-type-1',
    typeCode: 'user_gender',
    label: '未知',
    value: 'other',
    sort: 3,
    status: 'active',
    isDefault: true,
    cssClass: 'info',
    listClass: 'default',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  // 用户状态
  {
    id: 'dict-data-4',
    typeId: 'dict-type-2',
    typeCode: 'user_status',
    label: '正常',
    value: 'active',
    sort: 1,
    status: 'active',
    isDefault: true,
    cssClass: 'success',
    listClass: 'primary',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-5',
    typeId: 'dict-type-2',
    typeCode: 'user_status',
    label: '停用',
    value: 'inactive',
    sort: 2,
    status: 'active',
    isDefault: false,
    cssClass: 'danger',
    listClass: 'danger',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-6',
    typeId: 'dict-type-2',
    typeCode: 'user_status',
    label: '锁定',
    value: 'locked',
    sort: 3,
    status: 'active',
    isDefault: false,
    cssClass: 'warning',
    listClass: 'warning',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  // 设备状态
  {
    id: 'dict-data-7',
    typeId: 'dict-type-3',
    typeCode: 'device_status',
    label: '在线',
    value: 'online',
    sort: 1,
    status: 'active',
    isDefault: false,
    cssClass: 'success',
    listClass: 'primary',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-8',
    typeId: 'dict-type-3',
    typeCode: 'device_status',
    label: '离线',
    value: 'offline',
    sort: 2,
    status: 'active',
    isDefault: false,
    cssClass: 'danger',
    listClass: 'danger',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-9',
    typeId: 'dict-type-3',
    typeCode: 'device_status',
    label: '未激活',
    value: 'inactive',
    sort: 3,
    status: 'active',
    isDefault: true,
    cssClass: 'info',
    listClass: 'info',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  // 通信协议
  {
    id: 'dict-data-10',
    typeId: 'dict-type-4',
    typeCode: 'protocol',
    label: 'MQTT',
    value: 'MQTT',
    sort: 1,
    status: 'active',
    isDefault: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-11',
    typeId: 'dict-type-4',
    typeCode: 'protocol',
    label: 'HTTP',
    value: 'HTTP',
    sort: 2,
    status: 'active',
    isDefault: false,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-12',
    typeId: 'dict-type-4',
    typeCode: 'protocol',
    label: 'CoAP',
    value: 'CoAP',
    sort: 3,
    status: 'active',
    isDefault: false,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  // 网络类型
  {
    id: 'dict-data-13',
    typeId: 'dict-type-5',
    typeCode: 'network_type',
    label: 'WiFi',
    value: 'WiFi',
    sort: 1,
    status: 'active',
    isDefault: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-14',
    typeId: 'dict-type-5',
    typeCode: 'network_type',
    label: '以太网',
    value: 'Ethernet',
    sort: 2,
    status: 'active',
    isDefault: false,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-15',
    typeId: 'dict-type-5',
    typeCode: 'network_type',
    label: '4G',
    value: '4G',
    sort: 3,
    status: 'active',
    isDefault: false,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'dict-data-16',
    typeId: 'dict-type-5',
    typeCode: 'network_type',
    label: '5G',
    value: '5G',
    sort: 4,
    status: 'active',
    isDefault: false,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
]

export default [
  // 获取字典类型列表
  {
    url: '/api/dict/types',
    method: 'get',
    response: ({ query }: any) => {
      const { page = 1, pageSize = 10, keyword = '' } = query
      
      let filteredTypes = dictTypes

      if (keyword) {
        filteredTypes = filteredTypes.filter(type =>
          type.name.includes(keyword) ||
          type.code.includes(keyword)
        )
      }

      const start = (page - 1) * pageSize
      const end = start + pageSize
      const list = filteredTypes.slice(start, end)

      return {
        code: 200,
        message: 'success',
        data: {
          list,
          total: filteredTypes.length,
          page: Number(page),
          pageSize: Number(pageSize),
        },
      }
    },
  },

  // 获取所有字典类型
  {
    url: '/api/dict/types/all',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: 'success',
        data: dictTypes.filter(t => t.status === 'active'),
      }
    },
  },

  // 获取字典类型详情
  {
    url: '/api/dict/types/:id',
    method: 'get',
    response: ({ query }: any) => {
      const type = dictTypes.find(t => t.id === query.id)
      return {
        code: type ? 200 : 404,
        message: type ? 'success' : '字典类型不存在',
        data: type,
      }
    },
  },

  // 创建字典类型
  {
    url: '/api/dict/types',
    method: 'post',
    response: ({ body }: any) => {
      const newType: DictType = {
        id: `dict-type-${Date.now()}`,
        name: body.name,
        code: body.code,
        description: body.description,
        status: body.status || 'active',
        sort: body.sort || 999,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      dictTypes.unshift(newType)
      return {
        code: 200,
        message: '创建成功',
        data: newType,
      }
    },
  },

  // 更新字典类型
  {
    url: '/api/dict/types/:id',
    method: 'put',
    response: ({ query, body }: any) => {
      const index = dictTypes.findIndex(t => t.id === query.id)
      if (index > -1) {
        dictTypes[index] = {
          ...dictTypes[index],
          ...body,
          updatedAt: new Date().toISOString(),
        }
        return {
          code: 200,
          message: '更新成功',
          data: dictTypes[index],
        }
      }
      return {
        code: 404,
        message: '字典类型不存在',
        data: null,
      }
    },
  },

  // 删除字典类型
  {
    url: '/api/dict/types/:id',
    method: 'delete',
    response: ({ query }: any) => {
      const index = dictTypes.findIndex(t => t.id === query.id)
      if (index > -1) {
        // 删除类型下的所有数据
        dictData = dictData.filter(d => d.typeId !== query.id)
        dictTypes.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null,
        }
      }
      return {
        code: 404,
        message: '字典类型不存在',
        data: null,
      }
    },
  },

  // 获取字典数据（按类型Code）
  {
    url: '/api/dict/data/type/:typeCode',
    method: 'get',
    response: ({ query }: any) => {
      const data = dictData.filter(d => d.typeCode === query.typeCode && d.status === 'active')
      return {
        code: 200,
        message: 'success',
        data: data.sort((a, b) => (a.sort || 0) - (b.sort || 0)),
      }
    },
  },

  // 获取字典数据列表
  {
    url: '/api/dict/data',
    method: 'get',
    response: ({ query }: any) => {
      const { page = 1, pageSize = 10, typeId = '', keyword = '' } = query
      
      let filteredData = dictData

      if (typeId) {
        filteredData = filteredData.filter(d => d.typeId === typeId)
      }

      if (keyword) {
        filteredData = filteredData.filter(d =>
          d.label.includes(keyword) ||
          d.value.includes(keyword)
        )
      }

      const start = (page - 1) * pageSize
      const end = start + pageSize
      const list = filteredData.slice(start, end)

      return {
        code: 200,
        message: 'success',
        data: {
          list,
          total: filteredData.length,
          page: Number(page),
          pageSize: Number(pageSize),
        },
      }
    },
  },

  // 创建字典数据
  {
    url: '/api/dict/data',
    method: 'post',
    response: ({ body }: any) => {
      const newData: DictData = {
        id: `dict-data-${Date.now()}`,
        typeId: body.typeId,
        typeCode: body.typeCode,
        label: body.label,
        value: body.value,
        sort: body.sort || 999,
        status: body.status || 'active',
        isDefault: body.isDefault || false,
        cssClass: body.cssClass,
        listClass: body.listClass,
        remark: body.remark,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      dictData.unshift(newData)
      return {
        code: 200,
        message: '创建成功',
        data: newData,
      }
    },
  },

  // 更新字典数据
  {
    url: '/api/dict/data/:id',
    method: 'put',
    response: ({ query, body }: any) => {
      const index = dictData.findIndex(d => d.id === query.id)
      if (index > -1) {
        dictData[index] = {
          ...dictData[index],
          ...body,
          updatedAt: new Date().toISOString(),
        }
        return {
          code: 200,
          message: '更新成功',
          data: dictData[index],
        }
      }
      return {
        code: 404,
        message: '字典数据不存在',
        data: null,
      }
    },
  },

  // 删除字典数据
  {
    url: '/api/dict/data/:id',
    method: 'delete',
    response: ({ query }: any) => {
      const index = dictData.findIndex(d => d.id === query.id)
      if (index > -1) {
        dictData.splice(index, 1)
        return {
          code: 200,
          message: '删除成功',
          data: null,
        }
      }
      return {
        code: 404,
        message: '字典数据不存在',
        data: null,
      }
    },
  },

  // 刷新缓存
  {
    url: '/api/dict/refresh-cache',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '缓存刷新成功',
        data: null,
      }
    },
  },
]

