<template>
  <div class="login-container" :class="`theme-${appStore.currentTheme}`">
    <!-- 动态背景 -->
    <div class="background">
      <!-- 星空粒子 -->
      <div class="stars"></div>
      <div class="stars2"></div>
      <div class="stars3"></div>
      
      <!-- 网格线 -->
      <div class="grid-lines"></div>
      
      <!-- 光束效果 -->
      <div class="light-beams">
        <div class="beam beam-1"></div>
        <div class="beam beam-2"></div>
        <div class="beam beam-3"></div>
      </div>
      
      <!-- 浮动粒子 -->
      <div class="floating-particles">
        <span v-for="i in 20" :key="i" class="particle" :style="getParticleStyle(i)"></span>
      </div>
    </div>

    <!-- 主题切换按钮 -->
    <div class="theme-toggle">
      <el-dropdown trigger="click" @command="handleThemeChange">
        <el-button circle>
          <el-icon>
            <Cpu v-if="appStore.currentTheme === 'tech'" />
            <Moon v-else-if="appStore.currentTheme === 'dark'" />
            <Sunny v-else />
          </el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item 
              v-for="(config, key) in appStore.themeConfig" 
              :key="key"
              :command="key"
              :class="{ 'is-active': appStore.currentTheme === key }"
            >
              <el-icon>
                <Cpu v-if="key === 'tech'" />
                <Moon v-else-if="key === 'dark'" />
                <Sunny v-else />
              </el-icon>
              {{ config.name }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <!-- 登录表单 -->
    <div class="login-wrapper">
      <div class="login-box">
        <!-- 顶部装饰线 -->
        <div class="top-line"></div>
        
        <div class="login-header">
          <div class="logo-wrapper">
            <div class="logo-glow"></div>
            <img src="/logo.svg" alt="IoTSink Logo" class="logo" />
          </div>
          <h1 class="title font-tech">
            <span class="gradient-text">IoTSink Admin</span>
          </h1>
          <p class="subtitle">Modern Admin Template</p>
          <div class="title-decoration">
            <span class="dot"></span>
            <span class="line"></span>
            <span class="dot"></span>
          </div>
        </div>

        <el-form
          ref="formRef"
          :model="loginForm"
          :rules="rules"
          class="login-form"
          @keyup.enter="handleLogin"
        >
          <el-form-item prop="username">
            <div class="input-wrapper">
              <el-input
                v-model="loginForm.username"
                placeholder="请输入用户名"
                :prefix-icon="User"
                size="large"
              />
              <div class="input-glow"></div>
            </div>
          </el-form-item>

          <el-form-item prop="password">
            <div class="input-wrapper">
              <el-input
                v-model="loginForm.password"
                type="password"
                placeholder="请输入密码"
                :prefix-icon="Lock"
                size="large"
                show-password
              />
              <div class="input-glow"></div>
            </div>
          </el-form-item>

          <el-form-item>
            <button
              type="button"
              class="login-btn"
              :class="{ loading: loading }"
              :disabled="loading"
              @click="handleLogin"
            >
              <span class="btn-bg"></span>
              <span class="btn-text">{{ loading ? '登录中...' : '立即登录' }}</span>
              <span class="btn-shine"></span>
            </button>
          </el-form-item>
        </el-form>

        <div class="login-footer">
          <div class="footer-line"></div>
          <el-text type="info" size="small" class="footer-text">
            <el-icon><InfoFilled /></el-icon>
            默认账号：admin / admin123
          </el-text>
        </div>
        
        <!-- 底部装饰线 -->
        <div class="bottom-line"></div>
      </div>
    </div>

    <!-- 装饰元素 -->
    <div class="decorations">
      <!-- 圆环装饰 -->
      <div class="ring ring-1">
        <div class="ring-inner"></div>
      </div>
      <div class="ring ring-2">
        <div class="ring-inner"></div>
      </div>
      <div class="ring ring-3">
        <div class="ring-inner"></div>
      </div>
      
      <!-- 六边形装饰 -->
      <div class="hexagon hex-1"></div>
      <div class="hexagon hex-2"></div>
      
      <!-- 数据线条 -->
      <div class="data-lines">
        <div class="data-line line-1"></div>
        <div class="data-line line-2"></div>
        <div class="data-line line-3"></div>
      </div>
      
      <!-- 角落装饰 -->
      <div class="corner corner-tl"></div>
      <div class="corner corner-tr"></div>
      <div class="corner corner-bl"></div>
      <div class="corner corner-br"></div>
    </div>
    
    <!-- 版本信息 -->
    <div class="version-info">
      <span>v1.0.0</span>
      <span class="divider">|</span>
      <span>Powered by <a href="https://iotsink.com" target="_blank" class="brand-link">IoTSink</a></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock, InfoFilled, Cpu, Moon, Sunny } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useAppStore, type ThemeType } from '@/stores/app'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const appStore = useAppStore()

const formRef = ref<FormInstance>()
const loading = ref(false)

const loginForm = reactive({
  username: 'admin',
  password: 'admin123',
})

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少6位', trigger: 'blur' },
  ],
}

// 生成随机粒子样式
function getParticleStyle(_index: number) {
  const size = Math.random() * 4 + 2
  const left = Math.random() * 100
  const delay = Math.random() * 20
  const duration = Math.random() * 20 + 20
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
  }
}

// 切换主题
function handleThemeChange(theme: ThemeType) {
  appStore.setTheme(theme)
}

async function handleLogin() {
  if (!formRef.value) return

  await formRef.value.validate(async (valid) => {
    if (!valid) return

    loading.value = true
    try {
      await userStore.login(loginForm)
      ElMessage.success('登录成功')
      router.push('/')
    } catch (error: any) {
      ElMessage.error(error.message || '登录失败')
    } finally {
      loading.value = false
    }
  })
}

onMounted(() => {
  // 确保主题被正确应用
  appStore.initialize()
})
</script>

<style lang="scss" scoped>
.login-container {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: var(--bg-base);
  transition: background-color 0.3s ease;

  // 主题切换按钮
  .theme-toggle {
    position: absolute;
    top: 24px;
    right: 24px;
    z-index: 100;

    .el-button {
      background: var(--bg-glass);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);

      &:hover {
        background: var(--bg-glass-hover);
        border-color: var(--border-color-hover);
        color: var(--neon-cyan);
      }
    }
  }

  // =========================================
  // 动态背景
  // =========================================
  .background {
    position: absolute;
    inset: 0;
    z-index: 0;

    // 星空效果
    .stars, .stars2, .stars3 {
      position: absolute;
      inset: 0;
      background-repeat: repeat;
    }

    .stars {
      background-image: radial-gradient(2px 2px at 20px 30px, var(--neon-cyan), transparent),
                        radial-gradient(2px 2px at 40px 70px, var(--neon-purple), transparent),
                        radial-gradient(1px 1px at 90px 40px, var(--text-primary), transparent),
                        radial-gradient(2px 2px at 130px 80px, var(--neon-green), transparent);
      background-size: 200px 200px;
      animation: stars-move 100s linear infinite;
      opacity: 0.6;
    }

    .stars2 {
      background-image: radial-gradient(1px 1px at 50px 60px, var(--neon-cyan), transparent),
                        radial-gradient(1px 1px at 100px 20px, var(--neon-pink), transparent),
                        radial-gradient(2px 2px at 150px 100px, var(--neon-purple), transparent);
      background-size: 300px 300px;
      animation: stars-move 150s linear infinite reverse;
      opacity: 0.5;
    }

    .stars3 {
      background-image: radial-gradient(1px 1px at 80px 90px, var(--text-primary), transparent),
                        radial-gradient(1px 1px at 120px 50px, var(--neon-cyan), transparent);
      background-size: 400px 400px;
      animation: stars-move 200s linear infinite;
      opacity: 0.4;
    }

    @keyframes stars-move {
      from { transform: translateY(0); }
      to { transform: translateY(-2000px); }
    }

    // 网格线
    .grid-lines {
      position: absolute;
      inset: 0;
      background-image: 
        linear-gradient(var(--border-color-light) 1px, transparent 1px),
        linear-gradient(90deg, var(--border-color-light) 1px, transparent 1px);
      background-size: 80px 80px;
      mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 70%);
      opacity: 0.5;
    }

    // 光束效果
    .light-beams {
      position: absolute;
      inset: 0;
      overflow: hidden;

      .beam {
        position: absolute;
        width: 2px;
        height: 200%;
        transform-origin: top center;
      }

      .beam-1 {
        left: 20%;
        background: linear-gradient(to bottom, transparent, var(--neon-cyan), transparent);
        transform: rotate(-15deg);
        animation: beam-move 8s ease-in-out infinite;
        opacity: 0.3;
      }

      .beam-2 {
        left: 60%;
        background: linear-gradient(to bottom, transparent, var(--neon-purple), transparent);
        transform: rotate(10deg);
        animation: beam-move 10s ease-in-out infinite reverse;
        opacity: 0.3;
      }

      .beam-3 {
        left: 85%;
        background: linear-gradient(to bottom, transparent, var(--neon-pink), transparent);
        transform: rotate(-5deg);
        animation: beam-move 12s ease-in-out infinite;
        opacity: 0.2;
      }
    }

    @keyframes beam-move {
      0%, 100% { opacity: 0.3; transform: rotate(-15deg) translateX(0); }
      50% { opacity: 0.6; transform: rotate(-15deg) translateX(50px); }
    }

    // 浮动粒子
    .floating-particles {
      position: absolute;
      inset: 0;
      overflow: hidden;

      .particle {
        position: absolute;
        bottom: -10px;
        border-radius: 50%;
        background: radial-gradient(circle, var(--neon-cyan), transparent);
        animation: float-up linear infinite;
        opacity: 0.6;

        &:nth-child(odd) {
          background: radial-gradient(circle, var(--neon-purple), transparent);
        }

        &:nth-child(3n) {
          background: radial-gradient(circle, var(--neon-pink), transparent);
        }

        &:nth-child(4n) {
          background: radial-gradient(circle, var(--neon-green), transparent);
        }
      }
    }

    @keyframes float-up {
      0% { 
        transform: translateY(0) translateX(0) scale(1);
        opacity: 0;
      }
      10% { opacity: 0.6; }
      90% { opacity: 0.6; }
      100% { 
        transform: translateY(-100vh) translateX(100px) scale(0.5);
        opacity: 0;
      }
    }
  }

  // 明亮主题调整
  &.theme-light {
    .background {
      .stars, .stars2, .stars3 {
        opacity: 0.2;
      }

      .grid-lines {
        opacity: 0.3;
      }

      .light-beams .beam {
        opacity: 0.15;
      }

      .floating-particles .particle {
        opacity: 0.3;
      }
    }

    .decorations {
      .ring {
        opacity: 0.3;
      }

      .hexagon {
        opacity: 0.2;
      }

      .corner {
        opacity: 0.3;
      }
    }
  }

  // =========================================
  // 登录框
  // =========================================
  .login-wrapper {
    position: relative;
    z-index: 10;
  }

  .login-box {
    width: 480px;
    padding: 48px 44px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    backdrop-filter: blur(20px);
    position: relative;
    animation: box-appear 0.8s ease-out;
    transition: background-color 0.3s ease, border-color 0.3s ease;

    &::before {
      content: '';
      position: absolute;
      inset: -1px;
      border-radius: 24px;
      padding: 1px;
      background: var(--gradient-border-glow);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      animation: border-glow 3s ease-in-out infinite;
      opacity: 0.5;
    }

    // 顶部装饰线
    .top-line {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 60%;
      height: 3px;
      background: linear-gradient(90deg, transparent, var(--neon-cyan), var(--neon-purple), transparent);
      border-radius: 2px;
      box-shadow: var(--glow-cyan);
    }

    // 底部装饰线
    .bottom-line {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 40%;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--neon-purple), transparent);
      border-radius: 2px;
    }
  }

  @keyframes box-appear {
    from {
      opacity: 0;
      transform: translateY(30px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes border-glow {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 1; }
  }

  // =========================================
  // 登录头部
  // =========================================
  .login-header {
    text-align: center;
    margin-bottom: 40px;

    .logo-wrapper {
      position: relative;
      display: inline-block;
      margin-bottom: 20px;

      .logo-glow {
        position: absolute;
        inset: -20px;
        background: radial-gradient(circle, var(--neon-cyan), transparent 70%);
        animation: logo-pulse 3s ease-in-out infinite;
        opacity: 0.3;
      }

      .logo {
        width: 72px;
        height: 72px;
        position: relative;
        filter: drop-shadow(0 0 10px var(--neon-cyan));
        animation: logo-float 3s ease-in-out infinite;
      }
    }

    @keyframes logo-pulse {
      0%, 100% { transform: scale(1); opacity: 0.3; }
      50% { transform: scale(1.2); opacity: 0.5; }
    }

    @keyframes logo-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }

    .title {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 8px;
      letter-spacing: 2px;
    }

    .subtitle {
      color: var(--text-tertiary);
      font-size: 13px;
      letter-spacing: 4px;
      text-transform: uppercase;
      margin-bottom: 16px;
    }

    .title-decoration {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;

      .dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--neon-cyan);
        box-shadow: var(--glow-cyan);
      }

      .line {
        width: 60px;
        height: 1px;
        background: linear-gradient(90deg, var(--neon-cyan), var(--neon-purple));
      }
    }
  }

  // =========================================
  // 登录表单
  // =========================================
  .login-form {
    .el-form-item {
      margin-bottom: 28px;
    }

    .input-wrapper {
      position: relative;
      width: 100%;

      .input-glow {
        position: absolute;
        inset: 0;
        border-radius: 12px;
        opacity: 0;
        background: var(--gradient-card-blue);
        filter: blur(10px);
        transition: opacity 0.3s;
        pointer-events: none;
      }

      &:focus-within .input-glow {
        opacity: 1;
      }

      :deep(.el-input) {
        width: 100%;
      }

      :deep(.el-input__wrapper) {
        width: 100%;
        background: var(--bg-glass) !important;
        border: 1px solid var(--border-color) !important;
        border-radius: 12px !important;
        padding: 4px 16px 4px 16px;
        padding-right: 44px; // 为后缀图标预留空间
        height: 52px;
        box-sizing: border-box;
        transition: all 0.3s !important;

        &:hover {
          border-color: var(--border-color-hover) !important;
        }

        &.is-focus {
          border-color: var(--neon-cyan) !important;
          box-shadow: var(--glow-cyan) !important;
        }
      }

      :deep(.el-input__inner) {
        color: var(--text-primary) !important;
        font-size: 15px;

        &::placeholder {
          color: var(--text-disabled) !important;
        }
      }

      :deep(.el-input__prefix) {
        color: var(--text-tertiary);
        
        .el-icon {
          font-size: 20px;
        }
      }

      :deep(.el-input__suffix) {
        position: absolute;
        right: 16px;
        
        .el-input__suffix-inner {
          .el-icon {
            color: var(--text-tertiary);
            transition: color 0.3s;
            
            &:hover {
              color: var(--neon-cyan);
            }
          }
        }
      }
    }

    // 登录按钮
    .login-btn {
      width: 100%;
      height: 52px;
      border: none;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 4px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: all 0.3s;

      .btn-bg {
        position: absolute;
        inset: 0;
        background: var(--gradient-primary);
        background-size: 200% 200%;
        animation: gradient-move 3s ease infinite;
      }

      .btn-text {
        position: relative;
        z-index: 1;
        color: white;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      }

      .btn-shine {
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        animation: btn-shine 3s infinite;
      }

      &:hover {
        transform: translateY(-3px);
        box-shadow: var(--glow-rainbow);
      }

      &:active {
        transform: translateY(-1px);
      }

      &.loading {
        pointer-events: none;
        opacity: 0.8;
      }

      &:disabled {
        cursor: not-allowed;
      }
    }

    @keyframes gradient-move {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes btn-shine {
      0% { left: -100%; }
      20% { left: 100%; }
      100% { left: 100%; }
    }
  }

  // =========================================
  // 登录底部
  // =========================================
  .login-footer {
    text-align: center;
    margin-top: 24px;

    .footer-line {
      width: 100%;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--border-color), transparent);
      margin-bottom: 16px;
    }

    .footer-text {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--text-tertiary);
      font-size: 13px;

      .el-icon {
        color: var(--neon-cyan);
      }
    }
  }

  // =========================================
  // 装饰元素
  // =========================================
  .decorations {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;

    // 圆环
    .ring {
      position: absolute;
      border-radius: 50%;
      border: 1px solid;
      animation: ring-rotate linear infinite;

      .ring-inner {
        position: absolute;
        inset: 10%;
        border-radius: 50%;
        border: 1px dashed;
        opacity: 0.5;
        animation: ring-rotate linear infinite reverse;
      }
    }

    .ring-1 {
      width: 400px;
      height: 400px;
      top: -100px;
      left: -100px;
      border-color: var(--border-color-hover);
      animation-duration: 30s;

      .ring-inner {
        border-color: var(--border-color);
        animation-duration: 20s;
      }
    }

    .ring-2 {
      width: 300px;
      height: 300px;
      bottom: -50px;
      right: -50px;
      border-color: var(--border-color-hover);
      animation-duration: 25s;

      .ring-inner {
        border-color: var(--border-color);
        animation-duration: 15s;
      }
    }

    .ring-3 {
      width: 200px;
      height: 200px;
      top: 50%;
      left: 5%;
      border-color: var(--border-color-hover);
      animation-duration: 20s;
      opacity: 0.5;

      .ring-inner {
        border-color: var(--border-color);
        animation-duration: 12s;
      }
    }

    @keyframes ring-rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    // 六边形
    .hexagon {
      position: absolute;
      width: 100px;
      height: 115px;
      background: transparent;
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
      border: 1px solid var(--border-color-hover);
      animation: hex-float 8s ease-in-out infinite;

      &::before {
        content: '';
        position: absolute;
        inset: 2px;
        clip-path: inherit;
        background: var(--gradient-card-blue);
      }
    }

    .hex-1 {
      top: 15%;
      right: 10%;
      animation-delay: 0s;
    }

    .hex-2 {
      bottom: 20%;
      left: 8%;
      width: 80px;
      height: 92px;
      animation-delay: 2s;
    }

    @keyframes hex-float {
      0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.5; }
      50% { transform: translateY(-20px) rotate(10deg); opacity: 0.8; }
    }

    // 数据线条
    .data-lines {
      .data-line {
        position: absolute;
        height: 1px;
        background: linear-gradient(90deg, transparent, var(--neon-cyan), transparent);
        animation: data-flow 4s linear infinite;
      }

      .line-1 {
        width: 200px;
        top: 30%;
        left: -200px;
        animation-delay: 0s;
      }

      .line-2 {
        width: 150px;
        top: 60%;
        right: -150px;
        animation-delay: 1.5s;
        background: linear-gradient(90deg, transparent, var(--neon-purple), transparent);
      }

      .line-3 {
        width: 180px;
        bottom: 25%;
        left: -180px;
        animation-delay: 3s;
        background: linear-gradient(90deg, transparent, var(--neon-pink), transparent);
      }
    }

    @keyframes data-flow {
      0% { transform: translateX(0); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateX(calc(100vw + 200px)); opacity: 0; }
    }

    // 角落装饰
    .corner {
      position: absolute;
      width: 80px;
      height: 80px;

      &::before, &::after {
        content: '';
        position: absolute;
        background: linear-gradient(90deg, var(--neon-cyan), transparent);
      }

      &::before {
        width: 100%;
        height: 2px;
      }

      &::after {
        width: 2px;
        height: 100%;
      }
    }

    .corner-tl {
      top: 40px;
      left: 40px;
      
      &::before { top: 0; left: 0; }
      &::after { top: 0; left: 0; }
    }

    .corner-tr {
      top: 40px;
      right: 40px;
      
      &::before { 
        top: 0; 
        right: 0; 
        background: linear-gradient(270deg, var(--neon-purple), transparent);
      }
      &::after { 
        top: 0; 
        right: 0; 
        background: linear-gradient(180deg, var(--neon-purple), transparent);
      }
    }

    .corner-bl {
      bottom: 40px;
      left: 40px;
      
      &::before { 
        bottom: 0; 
        left: 0; 
        background: linear-gradient(90deg, var(--neon-pink), transparent);
      }
      &::after { 
        bottom: 0; 
        left: 0; 
        background: linear-gradient(0deg, var(--neon-pink), transparent);
      }
    }

    .corner-br {
      bottom: 40px;
      right: 40px;
      
      &::before { 
        bottom: 0; 
        right: 0; 
        background: linear-gradient(270deg, var(--neon-green), transparent);
      }
      &::after { 
        bottom: 0; 
        right: 0; 
        background: linear-gradient(0deg, var(--neon-green), transparent);
      }
    }
  }

  // =========================================
  // 版本信息
  // =========================================
  .version-info {
    position: absolute;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--text-disabled);
    font-size: 12px;
    z-index: 10;

    .divider {
      opacity: 0.3;
    }

    .brand-link {
      color: var(--neon-cyan);
      text-decoration: none;
      transition: all 0.3s;

      &:hover {
        color: var(--neon-purple);
        text-shadow: 0 0 10px var(--neon-cyan);
      }
    }
  }
}

// 响应式
@media (max-width: 576px) {
  .login-container {
    .login-box {
      width: 90%;
      padding: 36px 28px;
    }

    .decorations {
      .ring-1, .ring-2, .ring-3 {
        display: none;
      }
      
      .hexagon {
        display: none;
      }
    }
  }
}
</style>
