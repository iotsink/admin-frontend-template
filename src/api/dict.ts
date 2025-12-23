import request from '@/utils/request'
import type { DictType, DictData, PageParams, PageResult } from '@/types'

// ========== 字典类型 ==========

// 获取字典类型列表
export function getDictTypeList(params: PageParams) {
  return request.get<PageResult<DictType>>('/dict/types', { params })
}

// 获取所有字典类型
export function getAllDictTypes() {
  return request.get<DictType[]>('/dict/types/all')
}

// 获取字典类型详情
export function getDictTypeDetail(id: string) {
  return request.get<DictType>(`/dict/types/${id}`)
}

// 创建字典类型
export function createDictType(data: Partial<DictType>) {
  return request.post<DictType>('/dict/types', data)
}

// 更新字典类型
export function updateDictType(id: string, data: Partial<DictType>) {
  return request.put<DictType>(`/dict/types/${id}`, data)
}

// 删除字典类型
export function deleteDictType(id: string) {
  return request.delete(`/dict/types/${id}`)
}

// ========== 字典数据 ==========

// 获取字典数据列表（按类型Code）
export function getDictDataByType(typeCode: string) {
  return request.get<DictData[]>(`/dict/data/type/${typeCode}`)
}

// 获取字典数据列表
export function getDictDataList(params: PageParams & { typeId?: string }) {
  return request.get<PageResult<DictData>>('/dict/data', { params })
}

// 获取字典数据详情
export function getDictDataDetail(id: string) {
  return request.get<DictData>(`/dict/data/${id}`)
}

// 创建字典数据
export function createDictData(data: Partial<DictData>) {
  return request.post<DictData>('/dict/data', data)
}

// 更新字典数据
export function updateDictData(id: string, data: Partial<DictData>) {
  return request.put<DictData>(`/dict/data/${id}`, data)
}

// 删除字典数据
export function deleteDictData(id: string) {
  return request.delete(`/dict/data/${id}`)
}

// 刷新字典缓存
export function refreshDictCache() {
  return request.post('/dict/refresh-cache')
}

