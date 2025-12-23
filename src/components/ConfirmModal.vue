<template>
  <Teleport to="body">
    <Transition name="confirm-fade">
      <div v-if="visible" class="confirm-overlay" @click="handleOverlayClick">
        <Transition name="confirm-bounce">
          <div v-if="visible" class="confirm-container" @click.stop>
            <!-- 图标区域 -->
            <div class="confirm-icon-wrapper" :class="`confirm-icon-wrapper--${type}`">
              <div class="confirm-icon-bg"></div>
              <el-icon class="confirm-icon">
                <component :is="iconComponent" />
              </el-icon>
            </div>

            <!-- 内容区域 -->
            <div class="confirm-content">
              <h3 class="confirm-title">{{ title }}</h3>
              <p v-if="message" class="confirm-message">{{ message }}</p>
              <slot></slot>
            </div>

            <!-- 按钮区域 -->
            <div class="confirm-actions">
              <button class="confirm-btn confirm-btn--cancel" @click="handleCancel" :disabled="loading">
                {{ cancelText }}
              </button>
              <button 
                class="confirm-btn confirm-btn--confirm" 
                :class="`confirm-btn--${type}`"
                @click="handleConfirm" 
                :disabled="loading"
              >
                <span v-if="loading" class="confirm-btn-loading"></span>
                <span>{{ confirmText }}</span>
              </button>
            </div>

            <!-- 关闭按钮 -->
            <button v-if="showClose" class="confirm-close" @click="handleClose">
              <el-icon><Close /></el-icon>
            </button>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { 
  Close, 
  InfoFilled, 
  SuccessFilled, 
  WarningFilled, 
  CircleCloseFilled,
  QuestionFilled
} from '@element-plus/icons-vue'

interface Props {
  visible: boolean
  type?: 'info' | 'success' | 'warning' | 'error' | 'question'
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  showClose?: boolean
  closeOnClickModal?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'warning',
  title: '确认操作',
  message: '',
  confirmText: '确定',
  cancelText: '取消',
  showClose: true,
  closeOnClickModal: true,
  loading: false,
})

const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

const iconComponent = computed(() => {
  const iconMap = {
    info: InfoFilled,
    success: SuccessFilled,
    warning: WarningFilled,
    error: CircleCloseFilled,
    question: QuestionFilled,
  }
  return iconMap[props.type]
})

const handleClose = () => {
  emit('update:visible', false)
}

const handleConfirm = () => {
  if (!props.loading) {
    emit('confirm')
  }
}

const handleCancel = () => {
  if (!props.loading) {
    emit('update:visible', false)
    emit('cancel')
  }
}

const handleOverlayClick = () => {
  if (props.closeOnClickModal && !props.loading) {
    handleClose()
  }
}

// ESC 键关闭
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.visible && !props.loading) {
    handleClose()
  }
}

watch(
  () => props.visible,
  (val) => {
    if (val) {
      document.addEventListener('keydown', handleKeydown)
      document.body.style.overflow = 'hidden'
    } else {
      document.removeEventListener('keydown', handleKeydown)
      document.body.style.overflow = ''
    }
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
.confirm-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3500;
  padding: 20px;
}

.confirm-container {
  background: linear-gradient(145deg, #1e2a3a 0%, #1a1f2e 100%);
  border-radius: 20px;
  padding: 40px 32px 32px;
  width: 90%;
  max-width: 460px;
  position: relative;
  box-shadow: 
    0 25px 70px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, 
      transparent,
      #409eff,
      transparent
    );
    border-radius: 20px 20px 0 0;
  }
}

.confirm-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 28px;
  height: 28px;
  border: none;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 59, 48, 0.2);
    color: #ff3b30;
    transform: rotate(90deg);
  }
}

.confirm-icon-wrapper {
  width: 80px;
  height: 80px;
  margin: 0 auto 24px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .confirm-icon-bg {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    opacity: 0.15;
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  
  .confirm-icon {
    font-size: 48px;
    position: relative;
    z-index: 1;
    animation: iconBounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  
  &--info {
    .confirm-icon-bg {
      background: #409eff;
    }
    .confirm-icon {
      color: #409eff;
    }
  }
  
  &--success {
    .confirm-icon-bg {
      background: #67c23a;
    }
    .confirm-icon {
      color: #67c23a;
    }
  }
  
  &--warning {
    .confirm-icon-bg {
      background: #e6a23c;
    }
    .confirm-icon {
      color: #e6a23c;
    }
  }
  
  &--error {
    .confirm-icon-bg {
      background: #f56c6c;
    }
    .confirm-icon {
      color: #f56c6c;
    }
  }
  
  &--question {
    .confirm-icon-bg {
      background: #909399;
    }
    .confirm-icon {
      color: #909399;
    }
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.15;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.25;
  }
}

@keyframes iconBounce {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.confirm-content {
  text-align: center;
  margin-bottom: 32px;
}

.confirm-title {
  margin: 0 0 12px;
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 0.5px;
}

.confirm-message {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
}

.confirm-actions {
  display: flex;
  gap: 12px;
}

.confirm-btn {
  flex: 1;
  height: 44px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }
  
  &:active:not(:disabled)::before {
    width: 300px;
    height: 300px;
  }
  
  &--cancel {
    background: rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.12);
    
    &:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.2);
      transform: translateY(-1px);
    }
    
    &:active:not(:disabled) {
      transform: translateY(0);
    }
  }
  
  &--confirm {
    color: #fff;
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    
    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
    }
    
    &:active:not(:disabled) {
      transform: translateY(0);
    }
    
    &.confirm-btn--info {
      background: linear-gradient(135deg, #409eff 0%, #3a8ee6 100%);
    }
    
    &.confirm-btn--success {
      background: linear-gradient(135deg, #67c23a 0%, #5daf34 100%);
    }
    
    &.confirm-btn--warning {
      background: linear-gradient(135deg, #e6a23c 0%, #cf9236 100%);
    }
    
    &.confirm-btn--error {
      background: linear-gradient(135deg, #f56c6c 0%, #dd6161 100%);
    }
    
    &.confirm-btn--question {
      background: linear-gradient(135deg, #909399 0%, #82848a 100%);
    }
  }
}

.confirm-btn-loading {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// 动画
.confirm-fade-enter-active,
.confirm-fade-leave-active {
  transition: opacity 0.3s ease;
}

.confirm-fade-enter-from,
.confirm-fade-leave-to {
  opacity: 0;
}

.confirm-bounce-enter-active {
  animation: confirmIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.confirm-bounce-leave-active {
  animation: confirmOut 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes confirmIn {
  0% {
    opacity: 0;
    transform: scale(0.7) translateY(-30px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes confirmOut {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.9);
  }
}

// 响应式
@media (max-width: 480px) {
  .confirm-container {
    padding: 32px 24px 24px;
    max-width: 100%;
  }
  
  .confirm-icon-wrapper {
    width: 64px;
    height: 64px;
    margin-bottom: 20px;
    
    .confirm-icon {
      font-size: 40px;
    }
  }
  
  .confirm-title {
    font-size: 18px;
  }
  
  .confirm-message {
    font-size: 13px;
  }
  
  .confirm-actions {
    flex-direction: column-reverse;
    gap: 10px;
    
    .confirm-btn {
      width: 100%;
    }
  }
}
</style>

