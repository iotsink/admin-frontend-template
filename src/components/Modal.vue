<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="visible" class="modal-overlay" @click="handleOverlayClick">
        <Transition name="modal-scale">
          <div v-if="visible" class="modal-container" :style="containerStyle" @click.stop>
            <!-- 关闭按钮 -->
            <button v-if="showClose" class="modal-close" @click="handleClose">
              <el-icon><Close /></el-icon>
            </button>

            <!-- 头部 -->
            <div v-if="$slots.header || title" class="modal-header">
              <slot name="header">
                <div class="modal-header-content">
                  <el-icon v-if="icon" class="modal-icon" :class="`modal-icon--${type}`">
                    <component :is="icon" />
                  </el-icon>
                  <h3 class="modal-title">{{ title }}</h3>
                </div>
              </slot>
            </div>

            <!-- 内容 -->
            <div class="modal-body" :style="bodyStyle">
              <slot></slot>
            </div>

            <!-- 底部 -->
            <div v-if="$slots.footer || showFooter" class="modal-footer">
              <slot name="footer">
                <div class="modal-footer-buttons">
                  <el-button @click="handleCancel" :disabled="loading">
                    {{ cancelText }}
                  </el-button>
                  <el-button type="primary" @click="handleConfirm" :loading="loading">
                    {{ confirmText }}
                  </el-button>
                </div>
              </slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { Close } from '@element-plus/icons-vue'

interface Props {
  visible: boolean
  title?: string
  width?: string | number
  maxHeight?: string | number
  showClose?: boolean
  showFooter?: boolean
  closeOnClickModal?: boolean
  closeOnPressEscape?: boolean
  confirmText?: string
  cancelText?: string
  loading?: boolean
  type?: 'info' | 'success' | 'warning' | 'error'
  icon?: any
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  width: '600px',
  maxHeight: '80vh',
  showClose: true,
  showFooter: true,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  confirmText: '确定',
  cancelText: '取消',
  loading: false,
  type: 'info',
})

const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
  (e: 'close'): void
}>()

const containerStyle = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
}))

const bodyStyle = computed(() => ({
  maxHeight: typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight,
}))

const handleClose = () => {
  emit('update:visible', false)
  emit('close')
}

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('update:visible', false)
  emit('cancel')
}

const handleOverlayClick = () => {
  if (props.closeOnClickModal) {
    handleClose()
  }
}

// ESC 键关闭
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.closeOnPressEscape && props.visible) {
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
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  padding: 20px;
}

.modal-container {
  background: linear-gradient(135deg, #1e2a3a 0%, #1a1f2e 100%);
  border-radius: 16px;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 0 0 1px rgba(255, 255, 255, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  position: relative;
  max-width: 95vw;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, 
      transparent,
      #409eff,
      transparent
    );
    animation: shimmer 2s infinite;
  }
}

@keyframes shimmer {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}

.modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1;
  
  &:hover {
    background: rgba(255, 59, 48, 0.2);
    color: #ff3b30;
    transform: rotate(90deg);
  }
}

.modal-header {
  padding: 24px 24px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  
  .modal-header-content {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .modal-icon {
    font-size: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: rgba(64, 158, 255, 0.1);
    color: #409eff;
    
    &--success {
      background: rgba(103, 194, 58, 0.1);
      color: #67c23a;
    }
    
    &--warning {
      background: rgba(230, 162, 60, 0.1);
      color: #e6a23c;
    }
    
    &--error {
      background: rgba(245, 108, 108, 0.1);
      color: #f56c6c;
    }
  }
  
  .modal-title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #fff;
    letter-spacing: 0.5px;
  }
}

.modal-body {
  padding: 24px;
  color: rgba(255, 255, 255, 0.85);
  overflow-y: auto;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(64, 158, 255, 0.3);
    border-radius: 3px;
    
    &:hover {
      background: rgba(64, 158, 255, 0.5);
    }
  }
}

.modal-footer {
  padding: 16px 24px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  
  .modal-footer-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }
}

// 动画
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-scale-enter-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-scale-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-scale-enter-from {
  opacity: 0;
  transform: scale(0.9) translateY(-20px);
}

.modal-scale-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

// 响应式
@media (max-width: 768px) {
  .modal-container {
    width: 100% !important;
    margin: 0 12px;
  }
  
  .modal-header {
    padding: 20px 20px 12px;
    
    .modal-title {
      font-size: 16px;
    }
  }
  
  .modal-body {
    padding: 20px;
    max-height: 60vh !important;
  }
  
  .modal-footer {
    padding: 12px 20px 20px;
    
    .modal-footer-buttons {
      flex-direction: column-reverse;
      
      :deep(.el-button) {
        width: 100%;
        margin: 0;
      }
    }
  }
}
</style>

