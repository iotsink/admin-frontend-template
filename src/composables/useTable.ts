import { ref, reactive } from 'vue'
import type { PageParams } from '@/types'

export function useTable<T = any>(fetchFn: (params: PageParams) => Promise<any>) {
  const loading = ref(false)
  const data = ref<T[]>([])
  const total = ref(0)
  
  const pagination = reactive({
    page: 1,
    pageSize: 10
  })

  const searchParams = reactive<Record<string, any>>({})

  async function loadData(resetPage = false) {
    if (resetPage) {
      pagination.page = 1
    }

    loading.value = true
    try {
      const res = await fetchFn({
        page: pagination.page,
        pageSize: pagination.pageSize,
        ...searchParams
      })
      data.value = res.data.list
      total.value = res.data.total
    } finally {
      loading.value = false
    }
  }

  function handleSearch() {
    loadData(true)
  }

  function handleReset() {
    Object.keys(searchParams).forEach(key => {
      searchParams[key] = undefined
    })
    loadData(true)
  }

  function handlePageChange() {
    loadData()
  }

  return {
    loading,
    data,
    total,
    pagination,
    searchParams,
    loadData,
    handleSearch,
    handleReset,
    handlePageChange
  }
}

