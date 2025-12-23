<template>
  <div class="sidebar">
    <!-- Logo -->
    <div class="logo" :class="{ collapsed: appStore.sidebarCollapsed }">
      <div class="logo-container">
        <div class="logo-glow"></div>
        <img src="/logo.svg" alt="Logo" class="logo-img" />
      </div>
      <transition name="fade">
        <div v-if="!appStore.sidebarCollapsed" class="logo-text">
          <span class="gradient-text font-tech">IoTSink</span>
          <span class="text-primary">Admin</span>
        </div>
      </transition>
    </div>

    <!-- 菜单 -->
    <el-scrollbar class="menu-scrollbar">
      <el-menu
        :default-active="activeMenu"
        :collapse="appStore.sidebarCollapsed"
        :unique-opened="true"
        :default-openeds="defaultOpeneds"
      >
        <template v-for="route in menuRoutes" :key="route.path">
          <!-- 有子菜单 -->
          <el-sub-menu
            v-if="route.children && route.children.length > 0 && !route.meta?.hidden"
            :index="route.path"
            class="menu-item-wrapper"
          >
            <template #title>
              <div class="menu-icon-wrapper">
                <el-icon>
                  <component :is="route.meta?.icon || 'Document'" />
                </el-icon>
              </div>
              <span class="menu-text">{{ route.meta?.title }}</span>
            </template>
            <el-menu-item
              v-for="child in route.children.filter((c) => !c.meta?.hidden)"
              :key="child.path"
              :index="getFullPath(route.path, child.path)"
              @click="handleMenuClick(getFullPath(route.path, child.path))"
              class="sub-menu-item"
            >
              <div class="menu-icon-wrapper small" v-if="child.meta?.icon">
                <el-icon>
                  <component :is="child.meta.icon" />
                </el-icon>
              </div>
              <template #title>
                <span class="menu-text">{{ child.meta?.title }}</span>
              </template>
            </el-menu-item>
          </el-sub-menu>

          <!-- 无子菜单 -->
          <el-menu-item
            v-else-if="!route.meta?.hidden"
            :index="`/${route.path}`"
            @click="handleMenuClick(`/${route.path}`)"
            class="menu-item-wrapper"
          >
            <div class="menu-icon-wrapper">
              <el-icon>
                <component :is="route.meta?.icon || 'Document'" />
              </el-icon>
            </div>
            <template #title>
              <span class="menu-text">{{ route.meta?.title }}</span>
            </template>
          </el-menu-item>
        </template>
      </el-menu>
    </el-scrollbar>

    <!-- 底部信息 -->
    <div class="sidebar-footer">
      <!-- 状态指示器 -->
      <div class="status-indicator" v-if="!appStore.sidebarCollapsed">
        <div class="status-dot online"></div>
        <span class="status-text">系统运行正常</span>
      </div>
      
      <!-- 折叠按钮 -->
      <div class="collapse-btn" @click="appStore.toggleSidebar()">
        <div class="btn-bg"></div>
        <el-icon>
          <Fold v-if="!appStore.sidebarCollapsed" />
          <Expand v-else />
        </el-icon>
      </div>
    </div>
    
    <!-- 侧边装饰线 -->
    <div class="sidebar-decoration">
      <div class="deco-line"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import {
  Fold,
  Expand,
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const activeMenu = computed(() => {
  const path = route.path
  // 确保路径以 / 开头
  return path.startsWith('/') ? path : `/${path}`
})

const menuRoutes = computed(() => {
  const mainRoute = router.getRoutes().find((r) => r.path === '/')
  return mainRoute?.children || []
})

// 默认展开的菜单（根据当前路由）
const defaultOpeneds = computed(() => {
  const path = route.path
  const openeds: string[] = []
  
  // 如果在系统管理子页面，展开系统管理
  if (path.startsWith('/system')) {
    openeds.push('system')
  }
  
  return openeds
})

function getFullPath(parentPath: string, childPath: string) {
  // 如果子路径已经是完整路径，直接返回
  if (childPath.startsWith('/')) {
    return childPath
  }
  // 拼接父路径和子路径，确保以 / 开头
  const fullPath = `/${parentPath}/${childPath}`.replace(/\/+/g, '/')
  return fullPath
}

function handleMenuClick(path: string) {
  router.push(path)
}
</script>

<style lang="scss" scoped>
.sidebar {
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  background: var(--bg-card);
  transition: background-color 0.3s ease;

  // Logo 区域
  .logo {
    height: var(--header-height);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-md);
    padding: var(--spacing-md);
    border-bottom: 1px solid var(--border-color);
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s ease;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 80%;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--neon-cyan), transparent);
      opacity: 0.5;
    }

    &.collapsed {
      padding: var(--spacing-sm);
      gap: 0;

      .logo-container {
        .logo-img {
          width: 36px;
          height: 36px;
        }
      }
    }

    .logo-container {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;

      .logo-glow {
        position: absolute;
        inset: -10px;
        background: radial-gradient(circle, var(--neon-cyan), transparent 70%);
        animation: logo-pulse 3s ease-in-out infinite;
        opacity: 0.3;
      }

      .logo-img {
        width: 40px;
        height: 40px;
        position: relative;
        filter: drop-shadow(0 0 8px var(--neon-cyan));
        transition: all 0.3s;
      }
    }

    @keyframes logo-pulse {
      0%, 100% { transform: scale(1); opacity: 0.3; }
      50% { transform: scale(1.2); opacity: 0.5; }
    }

    .logo-text {
      display: flex;
      flex-direction: column;
      line-height: 1.2;

      .gradient-text {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 2px;
        background: var(--gradient-text-primary);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .text-primary {
        font-size: 11px;
        color: var(--text-tertiary);
        letter-spacing: 3px;
        text-transform: uppercase;
      }
    }
  }

  // 菜单滚动区域
  .menu-scrollbar {
    flex: 1;
    overflow: hidden;

    :deep(.el-scrollbar__wrap) {
      overflow-x: hidden;
    }
  }

  // 菜单样式
  :deep(.el-menu) {
    border-right: none;
    background: transparent;
    padding: var(--spacing-sm);

    .el-menu-item,
    .el-sub-menu__title {
      height: 48px;
      line-height: 48px;
      margin: 4px 0;
      border-radius: var(--border-radius-lg);
      transition: all 0.3s;

      .menu-icon-wrapper {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--border-radius-md);
        background: var(--bg-glass);
        margin-right: 12px;
        transition: all 0.3s;

        &.small {
          width: 28px;
          height: 28px;
          margin-right: 10px;
          background: transparent;
        }

        .el-icon {
          font-size: 18px;
          color: var(--text-secondary);
          transition: all 0.3s;
        }
      }

      .menu-text {
        font-size: 14px;
        font-weight: 500;
        transition: all 0.3s;
      }

      &:hover {
        background: var(--bg-hover);

        .menu-icon-wrapper {
          background: var(--gradient-card-blue);
          box-shadow: var(--glow-cyan);

          .el-icon {
            color: var(--neon-cyan);
            transform: scale(1.1);
          }
        }

        .menu-text {
          color: var(--neon-cyan);
        }
      }

      &.is-active {
        background: var(--gradient-card-blue);
        border-right: 3px solid var(--neon-cyan);
        box-shadow: inset 0 0 20px rgba(0, 212, 255, 0.05);

        .menu-icon-wrapper {
          background: var(--gradient-primary);
          box-shadow: var(--glow-cyan);

          .el-icon {
            color: white;
          }
        }

        .menu-text {
          color: var(--neon-cyan);
        }
      }
    }

    // 子菜单样式
    .el-sub-menu {
      .el-sub-menu__title {
        padding-left: 12px !important;

        .el-sub-menu__icon-arrow {
          color: var(--text-tertiary);
          transition: all 0.3s;
        }

        &:hover .el-sub-menu__icon-arrow {
          color: var(--neon-cyan);
        }
      }

      &.is-opened {
        > .el-sub-menu__title {
          .el-sub-menu__icon-arrow {
            color: var(--neon-cyan);
          }
        }
      }
    }

    .el-menu--inline {
      background: var(--bg-glass);
      border-radius: var(--border-radius-lg);
      margin: 4px 8px;
      padding: 4px;

      .el-menu-item {
        height: 42px;
        line-height: 42px;
        padding-left: 20px !important;
        margin: 2px 0;
        border-radius: var(--border-radius-md);

        &.is-active {
          background: var(--gradient-card-blue);
          border-right: 2px solid var(--neon-cyan);
        }
      }
    }

    // 折叠状态
    &.el-menu--collapse {
      width: 72px;

      .el-menu-item,
      .el-sub-menu__title {
        padding: 0 !important;
        justify-content: center;

        .menu-icon-wrapper {
          margin-right: 0;
        }
      }

      .el-sub-menu__icon-arrow {
        display: none;
      }
    }
  }

  // 底部区域
  .sidebar-footer {
    padding: var(--spacing-md);
    border-top: 1px solid var(--border-color);
    transition: border-color 0.3s ease;

    .status-indicator {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: var(--spacing-sm) var(--spacing-md);
      background: var(--bg-glass);
      border-radius: var(--border-radius-md);
      margin-bottom: var(--spacing-md);

      .status-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        
        &.online {
          background: var(--neon-green);
          box-shadow: 0 0 10px var(--neon-green);
          animation: status-pulse 2s ease-in-out infinite;
        }
      }

      .status-text {
        font-size: 12px;
        color: var(--text-tertiary);
      }
    }

    @keyframes status-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }

    .collapse-btn {
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--border-radius-lg);
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: all 0.3s;

      .btn-bg {
        position: absolute;
        inset: 0;
        background: var(--bg-glass);
        border: 1px solid var(--border-color);
        border-radius: inherit;
        transition: all 0.3s;
      }

      .el-icon {
        position: relative;
        z-index: 1;
        font-size: 18px;
        color: var(--text-secondary);
        transition: all 0.3s;
      }

      &:hover {
        .btn-bg {
          background: var(--bg-hover);
          border-color: var(--border-color-hover);
          box-shadow: var(--glow-cyan);
        }

        .el-icon {
          color: var(--neon-cyan);
          transform: scale(1.1);
        }
      }
    }
  }

  // 侧边装饰线
  .sidebar-decoration {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 1px;
    overflow: hidden;

    .deco-line {
      position: absolute;
      top: -100%;
      left: 0;
      width: 100%;
      height: 30%;
      background: linear-gradient(to bottom, transparent, var(--neon-cyan), var(--neon-purple), transparent);
      animation: deco-flow 8s linear infinite;
    }
  }

  @keyframes deco-flow {
    0% { top: -30%; }
    100% { top: 100%; }
  }
}

// 过渡动画
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>
