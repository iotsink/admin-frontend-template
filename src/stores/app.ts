import { defineStore } from 'pinia'
import { ref } from 'vue'

// 主题类型定义
export type ThemeType = 'tech' | 'dark' | 'light'

// 主题配置
export const themeConfig = {
  tech: {
    name: '科技',
    icon: 'Cpu',
    description: '炫酷霓虹科技风格'
  },
  dark: {
    name: '暗黑',
    icon: 'Moon',
    description: '经典深色主题'
  },
  light: {
    name: '明亮',
    icon: 'Sunny',
    description: '清新明亮主题'
  }
} as const

// 本地存储 key
const THEME_STORAGE_KEY = 'iot-platform-theme'
const SIDEBAR_STORAGE_KEY = 'iot-platform-sidebar'

export const useAppStore = defineStore('app', () => {
  // 侧边栏折叠状态
  const sidebarCollapsed = ref(false)
  
  // 当前主题
  const currentTheme = ref<ThemeType>('tech')
  
  // 加载状态
  const loading = ref(false)
  
  // 全屏状态
  const isFullscreen = ref(false)

  /**
   * 切换侧边栏
   */
  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarCollapsed.value))
  }

  /**
   * 设置主题
   */
  function setTheme(theme: ThemeType) {
    currentTheme.value = theme
    applyTheme(theme)
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }

  /**
   * 循环切换主题
   */
  function toggleTheme() {
    const themes: ThemeType[] = ['tech', 'dark', 'light']
    const currentIndex = themes.indexOf(currentTheme.value)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
  }

  /**
   * 应用主题到 DOM
   */
  function applyTheme(theme: ThemeType) {
    const html = document.documentElement
    const body = document.body
    
    // 移除所有主题类
    html.removeAttribute('data-theme')
    body.classList.remove('theme-tech', 'theme-dark', 'theme-light')
    
    // 应用新主题
    html.setAttribute('data-theme', theme)
    body.classList.add(`theme-${theme}`)
    
    // 设置 meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    const themeColors = {
      tech: '#0a0e27',
      dark: '#1a1a2e',
      light: '#f8fafc'
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', themeColors[theme])
    }
  }

  /**
   * 设置加载状态
   */
  function setLoading(value: boolean) {
    loading.value = value
  }

  /**
   * 切换全屏
   */
  async function toggleFullscreen() {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen()
      isFullscreen.value = true
    } else {
      await document.exitFullscreen()
      isFullscreen.value = false
    }
  }

  /**
   * 初始化
   */
  function initialize() {
    // 恢复侧边栏状态
    const savedSidebar = localStorage.getItem(SIDEBAR_STORAGE_KEY)
    if (savedSidebar !== null) {
      sidebarCollapsed.value = savedSidebar === 'true'
    }
    
    // 恢复主题
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeType | null
    if (savedTheme && ['tech', 'dark', 'light'].includes(savedTheme)) {
      setTheme(savedTheme)
    } else {
      // 默认使用科技主题
      setTheme('tech')
    }
    
    // 监听全屏变化
    document.addEventListener('fullscreenchange', () => {
      isFullscreen.value = !!document.fullscreenElement
    })
  }

  // 获取当前主题配置
  function getThemeConfig() {
    return themeConfig[currentTheme.value]
  }

  return {
    sidebarCollapsed,
    currentTheme,
    loading,
    isFullscreen,
    toggleSidebar,
    setTheme,
    toggleTheme,
    setLoading,
    toggleFullscreen,
    initialize,
    getThemeConfig,
    themeConfig,
  }
})
