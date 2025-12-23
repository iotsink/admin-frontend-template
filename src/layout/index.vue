<template>
  <div class="layout-container" :class="`theme-${appStore.currentTheme}`">
    <!-- 背景装饰 -->
    <div class="layout-background">
      <div class="bg-grid"></div>
      <div class="bg-glow glow-1"></div>
      <div class="bg-glow glow-2"></div>
    </div>
    
    <el-container>
      <!-- 侧边栏 -->
      <el-aside :width="sidebarWidth">
        <Sidebar />
      </el-aside>

      <el-container class="main-container">
        <!-- 顶部导航栏 -->
        <el-header>
          <Header />
        </el-header>

        <!-- 主内容区域 -->
        <el-main>
          <div class="main-content">
            <router-view v-slot="{ Component, route }">
              <transition name="page-transition" mode="out-in">
                <keep-alive :include="cachedViews">
                  <component :is="Component" :key="route.path" />
                </keep-alive>
              </transition>
            </router-view>
          </div>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAppStore } from '@/stores/app'
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'

const appStore = useAppStore()

const sidebarWidth = computed(() => {
  return appStore.sidebarCollapsed ? '72px' : '260px'
})

const cachedViews = ref(['Dashboard', 'Devices', 'Products'])
</script>

<style lang="scss" scoped>
.layout-container {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  position: relative;
  background: var(--bg-base);
  transition: background-color 0.3s ease;

  // 背景装饰
  .layout-background {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;

    .bg-grid {
      position: absolute;
      inset: 0;
      background-image: 
        linear-gradient(rgba(var(--neon-cyan-rgb, 0, 212, 255), 0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(var(--neon-cyan-rgb, 0, 212, 255), 0.02) 1px, transparent 1px);
      background-size: 60px 60px;
      opacity: 0.5;
    }

    .bg-glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.2;
      transition: opacity 0.3s ease;
    }

    .glow-1 {
      width: 600px;
      height: 600px;
      top: -200px;
      right: -100px;
      background: radial-gradient(circle, var(--neon-cyan), transparent 70%);
      animation: glow-float 15s ease-in-out infinite;
    }

    .glow-2 {
      width: 500px;
      height: 500px;
      bottom: -150px;
      left: -100px;
      background: radial-gradient(circle, var(--neon-purple), transparent 70%);
      animation: glow-float 20s ease-in-out infinite reverse;
    }

    @keyframes glow-float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(50px, 30px) scale(1.1); }
    }
  }

  // 明亮主题减少背景效果
  &.theme-light {
    .layout-background {
      .bg-grid {
        opacity: 0.3;
      }

      .bg-glow {
        opacity: 0.1;
      }
    }
  }

  .el-container {
    height: 100%;
    position: relative;
    z-index: 1;
  }

  .el-aside {
    background: transparent;
    border-right: 1px solid var(--border-color);
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s ease;
    overflow: hidden;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 1px;
      height: 100%;
      background: linear-gradient(
        180deg,
        transparent,
        var(--border-color-hover) 20%,
        var(--border-color-hover) 80%,
        transparent
      );
      opacity: 0.5;
    }
  }

  .main-container {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .el-header {
    height: var(--header-height);
    background: transparent;
    border-bottom: 1px solid var(--border-color);
    padding: 0;
    display: flex;
    align-items: center;
    position: relative;
    transition: border-color 0.3s ease;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(
        90deg,
        transparent,
        var(--border-color-hover) 20%,
        var(--border-color-hover) 80%,
        transparent
      );
      opacity: 0.5;
    }
  }

  .el-main {
    padding: 0;
    overflow: hidden;
    background: transparent;

    .main-content {
      height: 100%;
      padding: var(--spacing-xl);
      overflow-y: auto;
      overflow-x: hidden;

      // 自定义滚动条
      &::-webkit-scrollbar {
        width: 6px;
      }

      &::-webkit-scrollbar-track {
        background: transparent;
      }

      &::-webkit-scrollbar-thumb {
        background: var(--scrollbar-thumb);
        border-radius: 3px;

        &:hover {
          filter: brightness(1.2);
        }
      }
    }
  }
}

// 页面切换动画
.page-transition-enter-active {
  animation: page-enter 0.4s ease-out;
}

.page-transition-leave-active {
  animation: page-leave 0.3s ease-in;
}

@keyframes page-enter {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes page-leave {
  0% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translateY(-10px) scale(0.98);
  }
}
</style>
