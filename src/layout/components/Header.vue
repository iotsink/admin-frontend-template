<template>
  <div class="header">
    <!-- 左侧 -->
    <div class="header-left">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path" :to="item.path">
          <span class="breadcrumb-text">{{ item.meta?.title }}</span>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <!-- 右侧 -->
    <div class="header-right">
      <!-- 搜索框 -->
      <div class="search-box">
        <el-icon><Search /></el-icon>
        <input type="text" placeholder="搜索..." />
        <kbd>⌘K</kbd>
      </div>

      <!-- 实时时间 -->
      <div class="time-display">
        <div class="time-icon">
          <el-icon><Clock /></el-icon>
        </div>
        <div class="time-content">
          <span class="time-value">{{ currentTime }}</span>
          <span class="time-date">{{ currentDate }}</span>
        </div>
      </div>

      <!-- 快捷操作 -->
      <div class="quick-actions">
        <!-- 告警通知 -->
        <div class="action-item notification" @click="handleAlertClick">
          <div class="action-icon">
            <el-badge :value="unreadCount" :hidden="unreadCount === 0">
              <el-icon :size="20"><Bell /></el-icon>
            </el-badge>
          </div>
          <div class="action-pulse" v-if="unreadCount > 0"></div>
        </div>

        <!-- 全屏 -->
        <div class="action-item" @click="appStore.toggleFullscreen()">
          <div class="action-icon">
            <el-icon :size="20">
              <FullScreen v-if="!appStore.isFullscreen" />
              <Minus v-else />
            </el-icon>
          </div>
        </div>

        <!-- 主题切换 -->
        <el-dropdown trigger="click" @command="handleThemeChange">
          <div class="action-item theme-switcher">
            <div class="action-icon">
              <el-icon :size="20">
                <Cpu v-if="appStore.currentTheme === 'tech'" />
                <Moon v-else-if="appStore.currentTheme === 'dark'" />
                <Sunny v-else />
              </el-icon>
            </div>
          </div>
          <template #dropdown>
            <el-dropdown-menu class="theme-dropdown">
              <div class="dropdown-title">选择主题</div>
              <el-dropdown-item 
                v-for="(config, key) in appStore.themeConfig" 
                :key="key"
                :command="key"
                :class="{ active: appStore.currentTheme === key }"
              >
                <div class="theme-option">
                  <div class="theme-icon" :class="`theme-icon-${key}`">
                    <el-icon>
                      <Cpu v-if="key === 'tech'" />
                      <Moon v-else-if="key === 'dark'" />
                      <Sunny v-else />
                    </el-icon>
                  </div>
                  <div class="theme-info">
                    <span class="theme-name">{{ config.name }}</span>
                    <span class="theme-desc">{{ config.description }}</span>
                  </div>
                  <el-icon v-if="appStore.currentTheme === key" class="check-icon"><Check /></el-icon>
                </div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>

      <!-- 分隔线 -->
      <div class="header-divider"></div>

      <!-- 用户信息 -->
      <el-dropdown @command="handleCommand" trigger="click">
        <div class="user-info">
          <div class="user-avatar">
            <el-avatar :src="userStore.userInfo?.avatar" :size="36">
              {{ userStore.userInfo?.username?.charAt(0).toUpperCase() }}
            </el-avatar>
            <span class="user-status online"></span>
          </div>
          <div class="user-details">
            <span class="user-name">{{ userStore.userInfo?.username }}</span>
            <span class="user-role">管理员</span>
          </div>
          <el-icon class="dropdown-arrow"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu class="user-dropdown">
            <div class="dropdown-header">
              <el-avatar :src="userStore.userInfo?.avatar" :size="48">
                {{ userStore.userInfo?.username?.charAt(0).toUpperCase() }}
              </el-avatar>
              <div class="header-info">
                <span class="name">{{ userStore.userInfo?.username }}</span>
                <span class="email">admin@iotsink.com</span>
              </div>
            </div>
            <div class="dropdown-divider"></div>
            <el-dropdown-item command="profile">
              <el-icon><User /></el-icon>
              <span>个人中心</span>
            </el-dropdown-item>
            <el-dropdown-item command="settings">
              <el-icon><Setting /></el-icon>
              <span>系统设置</span>
            </el-dropdown-item>
            <div class="dropdown-divider"></div>
            <el-dropdown-item command="logout" class="logout-item">
              <el-icon><SwitchButton /></el-icon>
              <span>退出登录</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
    
    <!-- 底部装饰线 -->
    <div class="header-decoration">
      <div class="deco-line"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore, type ThemeType } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import { ElMessageBox, ElMessage } from 'element-plus'
import { formatDate } from '@/utils/date'
import {
  Search,
  Clock,
  Bell,
  FullScreen,
  Minus,
  Moon,
  Sunny,
  Cpu,
  User,
  Setting,
  SwitchButton,
  ArrowDown,
  Check,
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()

// 当前时间
const currentTime = ref(formatDate(new Date(), 'HH:mm:ss'))
const currentDate = ref(formatDate(new Date(), 'YYYY-MM-DD'))
let timer: ReturnType<typeof setInterval>

// 面包屑
const breadcrumbs = computed(() => {
  const matched = route.matched.filter((item) => item.meta?.title)
  return matched
})

// 未读消息数量（模板示例，实际使用时可对接消息系统）
const unreadCount = ref(0)

// 更新时间
function updateTime() {
  currentTime.value = formatDate(new Date(), 'HH:mm:ss')
  currentDate.value = formatDate(new Date(), 'YYYY-MM-DD')
}

// 点击消息通知
function handleAlertClick() {
  ElMessage.info('消息通知功能待实现')
}

// 切换主题
function handleThemeChange(theme: ThemeType) {
  appStore.setTheme(theme)
  ElMessage.success(`已切换到${appStore.themeConfig[theme].name}主题`)
}

// 下拉菜单命令
async function handleCommand(command: string) {
  switch (command) {
    case 'profile':
      ElMessage.info('个人中心功能待实现')
      break
    case 'settings':
      ElMessage.info('系统设置功能待实现')
      break
    case 'logout':
      await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
      await userStore.logout()
      router.push('/login')
      break
  }
}

onMounted(() => {
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style lang="scss" scoped>
.header {
  width: 100%;
  height: 100%;
  padding: 0 var(--spacing-xl);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-card);
  position: relative;

  // 左侧区域
  .header-left {
    :deep(.el-breadcrumb) {
      .el-breadcrumb__item {
        .el-breadcrumb__inner {
          color: var(--text-tertiary);
          font-weight: 500;
          transition: all 0.3s;

          &:hover {
            color: var(--neon-cyan);
          }

          &.is-link:hover {
            color: var(--neon-cyan);
            text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
          }
        }

        &:last-child .el-breadcrumb__inner {
          color: var(--text-primary);
        }

        .el-breadcrumb__separator {
          color: var(--text-disabled);
        }
      }
    }
  }

  // 右侧区域
  .header-right {
    display: flex;
    align-items: center;
    gap: var(--spacing-lg);

    // 搜索框
    .search-box {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: 8px 16px;
      background: var(--bg-glass);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-full);
      transition: all 0.3s;

      .el-icon {
        color: var(--text-tertiary);
        font-size: 16px;
      }

      input {
        background: transparent;
        border: none;
        outline: none;
        color: var(--text-primary);
        font-size: 13px;
        width: 160px;

        &::placeholder {
          color: var(--text-disabled);
        }
      }

      kbd {
        padding: 2px 6px;
        background: var(--bg-glass);
        border: 1px solid var(--border-color);
        border-radius: 4px;
        font-size: 11px;
        color: var(--text-tertiary);
        font-family: inherit;
      }

      &:hover, &:focus-within {
        border-color: var(--border-color-hover);
        background: var(--bg-glass-hover);
        box-shadow: var(--glow-cyan);

        .el-icon {
          color: var(--neon-cyan);
        }
      }
    }

    // 时间显示
    .time-display {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: 6px 14px;
      background: var(--bg-glass);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-lg);

      .time-icon {
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--gradient-card-blue);
        border-radius: var(--border-radius-md);

        .el-icon {
          color: var(--neon-cyan);
          font-size: 16px;
        }
      }

      .time-content {
        display: flex;
        flex-direction: column;
        line-height: 1.2;

        .time-value {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          font-family: 'Orbitron', monospace;
          letter-spacing: 1px;
        }

        .time-date {
          font-size: 11px;
          color: var(--text-tertiary);
        }
      }
    }

    // 快捷操作
    .quick-actions {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);

      .action-item {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--border-radius-lg);
        cursor: pointer;
        position: relative;
        transition: all 0.3s;

        .action-icon {
          position: relative;
          z-index: 1;
          color: var(--text-secondary);
          transition: all 0.3s;
        }

        .action-pulse {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: rgba(255, 71, 87, 0.2);
          animation: action-pulse 2s ease-in-out infinite;
        }

        @keyframes action-pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0; }
        }

        &:hover {
          background: var(--bg-glass-hover);

          .action-icon {
            color: var(--neon-cyan);
            transform: scale(1.1);
          }
        }

        &.notification {
          :deep(.el-badge__content) {
            background: linear-gradient(135deg, var(--neon-red), var(--neon-orange));
            border: none;
            font-size: 10px;
            height: 16px;
            line-height: 16px;
            padding: 0 5px;
          }
        }
        
        &.theme-switcher {
          &:hover .action-icon {
            color: var(--neon-purple);
          }
        }
      }
    }

    // 分隔线
    .header-divider {
      width: 1px;
      height: 32px;
      background: linear-gradient(180deg, transparent, var(--border-color), transparent);
    }

    // 用户信息
    .user-info {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      padding: 6px 12px;
      border-radius: var(--border-radius-lg);
      cursor: pointer;
      transition: all 0.3s;

      .user-avatar {
        position: relative;

        :deep(.el-avatar) {
          border: 2px solid var(--border-color);
          transition: all 0.3s;
        }

        .user-status {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: 2px solid var(--bg-card);

          &.online {
            background: var(--neon-green);
            box-shadow: 0 0 8px var(--neon-green);
          }
        }
      }

      .user-details {
        display: flex;
        flex-direction: column;
        line-height: 1.3;

        .user-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .user-role {
          font-size: 11px;
          color: var(--neon-cyan);
        }
      }

      .dropdown-arrow {
        color: var(--text-tertiary);
        font-size: 12px;
        transition: all 0.3s;
      }

      &:hover {
        background: var(--bg-glass-hover);

        .user-avatar :deep(.el-avatar) {
          border-color: var(--neon-cyan);
          box-shadow: var(--glow-cyan);
        }

        .dropdown-arrow {
          color: var(--neon-cyan);
          transform: rotate(180deg);
        }
      }
    }
  }

  // 底部装饰线
  .header-decoration {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
    overflow: hidden;

    .deco-line {
      position: absolute;
      left: -100%;
      width: 50%;
      height: 100%;
      background: linear-gradient(90deg, transparent, var(--neon-cyan), var(--neon-purple), transparent);
      animation: deco-flow 6s linear infinite;
    }
  }

  @keyframes deco-flow {
    0% { left: -50%; }
    100% { left: 100%; }
  }
}

// 主题下拉菜单样式
:deep(.theme-dropdown) {
  background: var(--bg-card) !important;
  border: 1px solid var(--border-color) !important;
  border-radius: var(--border-radius-xl) !important;
  backdrop-filter: blur(20px) !important;
  padding: var(--spacing-sm) !important;
  min-width: 240px;

  .dropdown-title {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: 12px;
    font-weight: 600;
    color: var(--text-tertiary);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .el-dropdown-menu__item {
    padding: 0 !important;
    margin: 4px 0;
    border-radius: var(--border-radius-lg);
    overflow: hidden;

    &:hover {
      background: var(--bg-hover) !important;
    }

    &.active {
      background: var(--gradient-card-blue) !important;
      
      .theme-option {
        .theme-name {
          color: var(--neon-cyan);
        }
      }
    }

    .theme-option {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      padding: var(--spacing-md);

      .theme-icon {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--border-radius-lg);
        transition: all 0.3s;

        .el-icon {
          font-size: 20px;
          color: white;
        }

        &.theme-icon-tech {
          background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
        }

        &.theme-icon-dark {
          background: linear-gradient(135deg, #374151, #1f2937);
        }

        &.theme-icon-light {
          background: linear-gradient(135deg, #fbbf24, #f97316);
        }
      }

      .theme-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 2px;

        .theme-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .theme-desc {
          font-size: 12px;
          color: var(--text-tertiary);
        }
      }

      .check-icon {
        color: var(--neon-cyan);
        font-size: 18px;
      }
    }
  }
}

// 用户下拉菜单样式
:deep(.user-dropdown) {
  background: var(--bg-card) !important;
  border: 1px solid var(--border-color) !important;
  border-radius: var(--border-radius-xl) !important;
  backdrop-filter: blur(20px) !important;
  padding: 0 !important;
  min-width: 220px;
  overflow: hidden;

  .dropdown-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    padding: var(--spacing-lg);
    background: var(--bg-glass);

    .header-info {
      display: flex;
      flex-direction: column;

      .name {
        font-size: 15px;
        font-weight: 600;
        color: var(--text-primary);
      }

      .email {
        font-size: 12px;
        color: var(--text-tertiary);
      }
    }
  }

  .dropdown-divider {
    height: 1px;
    background: var(--border-color);
    margin: var(--spacing-xs) var(--spacing-md);
  }

  .el-dropdown-menu__item {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    padding: 12px var(--spacing-lg);
    color: var(--text-secondary);
    transition: all 0.3s;

    .el-icon {
      font-size: 16px;
    }

    &:hover {
      background: var(--bg-hover);
      color: var(--neon-cyan);
    }

    &.logout-item {
      color: var(--neon-red);

      &:hover {
        background: rgba(255, 71, 87, 0.1);
        color: var(--neon-red);
      }
    }
  }
}
</style>
