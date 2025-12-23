import { defineStore } from 'pinia'
import { ref } from 'vue'
import { localCache } from '@/utils/storage'
import { login, logout, getUserInfo } from '@/api/auth'
import type { User, LoginParams } from '@/types'

const TOKEN_KEY = 'access_token'
const REFRESH_TOKEN_KEY = 'refresh_token'
const USER_KEY = 'user_info'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(localCache.get(TOKEN_KEY) || '')
  const refreshToken = ref<string>(localCache.get(REFRESH_TOKEN_KEY) || '')
  const userInfo = ref<User | null>(localCache.get(USER_KEY))

  /**
   * 登录
   */
  async function loginAction(params: LoginParams) {
    try {
      const res = await login(params)
      
      token.value = res.data.token
      refreshToken.value = res.data.refreshToken
      userInfo.value = res.data.user
      
      // 保存到本地
      localCache.set(TOKEN_KEY, token.value)
      localCache.set(REFRESH_TOKEN_KEY, refreshToken.value)
      localCache.set(USER_KEY, userInfo.value)
      
      return res
    } catch (error) {
      throw error
    }
  }

  /**
   * 登出
   */
  async function logoutAction() {
    try {
      await logout()
    } finally {
      clearLocalAuthAction()
    }
  }

  /**
   * 清除本地认证信息（不调用后端API，用于401时防止循环）
   */
  function clearLocalAuthAction() {
    token.value = ''
    refreshToken.value = ''
    userInfo.value = null
    
    localCache.remove(TOKEN_KEY)
    localCache.remove(REFRESH_TOKEN_KEY)
    localCache.remove(USER_KEY)
  }

  /**
   * 获取用户信息
   */
  async function getUserInfoAction() {
    try {
      const res = await getUserInfo()
      userInfo.value = res.data
      localCache.set(USER_KEY, userInfo.value)
      return res
    } catch (error) {
      throw error
    }
  }

  /**
   * 设置Token
   */
  function setToken(newToken: string) {
    token.value = newToken
    localCache.set(TOKEN_KEY, newToken)
  }

  return {
    token,
    refreshToken,
    userInfo,
    login: loginAction,
    logout: logoutAction,
    clearLocalAuth: clearLocalAuthAction,
    getUserInfo: getUserInfoAction,
    setToken,
  }
})

