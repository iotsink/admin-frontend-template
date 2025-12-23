import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import router from '@/router'

// 标记是否正在处理登出，防止循环
let isLoggingOut = false

// 获取 API 基础路径
function getBaseURL(): string {
  // 1. 优先使用环境变量配置
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL
  }
  
  // 2. 开发环境使用 /api（会被 vite 代理或 mock 拦截）
  if (import.meta.env.DEV) {
    return '/api'
  }
  
  // 3. 生产环境默认使用 /api（需要 nginx 配置代理）
  return '/api'
}

// 创建axios实例
const service: AxiosInstance = axios.create({
  baseURL: getBaseURL(),
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    const token = userStore.token

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const res = response.data

    // 添加调试日志
    console.log('🌐 API 响应:', {
      url: response.config.url,
      status: response.status,
      data: res
    })

    // 如果返回的状态码不是200，则判断为错误
    if (res.code && res.code !== 200) {
      ElMessage.error(res.message || '请求失败')

      // 401: 未授权（防止循环调用）
      if (res.code === 401 && !isLoggingOut) {
        handleUnauthorized()
      }

      return Promise.reject(new Error(res.message || '请求失败'))
    }

    return res
  },
  (error) => {
    console.error('Response error:', error)

    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 401:
          // 防止循环调用
          if (!isLoggingOut) {
            ElMessage.error('登录已过期，请重新登录')
            handleUnauthorized()
          }
          break
        case 403:
          ElMessage.error('没有权限访问该资源')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器错误')
          break
        default:
          ElMessage.error(data?.message || '请求失败')
      }
    } else if (error.request) {
      ElMessage.error('网络错误，请检查网络连接')
    } else {
      ElMessage.error('请求配置错误')
    }

    return Promise.reject(error)
  }
)

/**
 * 处理未授权（401），防止循环调用
 */
function handleUnauthorized() {
  if (isLoggingOut) return
  
  isLoggingOut = true
  const userStore = useUserStore()
  
  // 直接清除本地状态，不调用后端logout接口（避免循环）
  userStore.clearLocalAuth()
  router.push('/login')
  
  // 重置标记，允许下次正常处理
  setTimeout(() => {
    isLoggingOut = false
  }, 1000)
}

// API响应类型
interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 封装请求方法
export default {
  get<T = any>(url: string, params?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.get(url, { params, ...config })
  },

  post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.post(url, data, config)
  },

  put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.put(url, data, config)
  },

  delete<T = any>(url: string, params?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.delete(url, { params, ...config })
  },

  patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.patch(url, data, config)
  },
}

export { service }

