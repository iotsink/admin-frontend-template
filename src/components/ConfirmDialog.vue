<template>
  <el-dialog
    v-model="visible"
    :title="title"
    :width="width"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    destroy-on-close
    align-center
  >
    <div class="confirm-content">
      <div class="confirm-icon" :class="`icon-${type}`">
        <el-icon :size="48">
          <WarningFilled v-if="type === 'warning'" />
          <QuestionFilled v-if="type === 'info'" />
          <CircleCloseFilled v-if="type === 'error'" />
          <SuccessFilled v-if="type === 'success'" />
        </el-icon>
      </div>
      <div class="confirm-message">
        <div class="message-title">{{ message }}</div>
        <div v-if="description" class="message-description">{{ description }}</div>
      </div>
    </div>
    <template #footer>
      <el-button @click="handleCancel" :disabled="loading">
        {{ cancelText }}
      </el-button>
      <el-button
        :type="confirmButtonType"
        @click="handleConfirm"
        :loading="loading"
      >
        {{ confirmText }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { WarningFilled, QuestionFilled, CircleCloseFilled, SuccessFilled } from '@element-plus/icons-vue'

interface Props {
  modelValue: boolean
  title?: string
  message: string
  description?: string
  type?: 'warning' | 'info' | 'error' | 'success'
  confirmText?: string
  cancelText?: string
  width?: string | number
  confirmButtonType?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

const props = withDefaults(defineProps<Props>(), {
  title: '提示',
  type: 'warning',
  confirmText: '确定',
  cancelText: '取消',
  width: '420px',
  confirmButtonType: 'primary',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

const visible = ref(props.modelValue)
const loading = ref(false)

watch(() => props.modelValue, (val) => {
  visible.value = val
})

watch(visible, (val) => {
  emit('update:modelValue', val)
})

function handleConfirm() {
  emit('confirm')
}

function handleCancel() {
  visible.value = false
  emit('cancel')
}

// 暴露方法供外部调用
defineExpose({
  setLoading: (val: boolean) => {
    loading.value = val
  },
  close: () => {
    visible.value = false
  },
})
</script>

<style lang="scss" scoped>
.confirm-content {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 0;

  .confirm-icon {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;

    &.icon-warning {
      color: var(--el-color-warning);
      background-color: var(--el-color-warning-light-9);
    }

    &.icon-info {
      color: var(--el-color-info);
      background-color: var(--el-color-info-light-9);
    }

    &.icon-error {
      color: var(--el-color-danger);
      background-color: var(--el-color-danger-light-9);
    }

    &.icon-success {
      color: var(--el-color-success);
      background-color: var(--el-color-success-light-9);
    }
  }

  .confirm-message {
    flex: 1;
    padding-top: 4px;

    .message-title {
      font-size: 16px;
      font-weight: 500;
      color: var(--el-text-color-primary);
      margin-bottom: 8px;
      line-height: 1.5;
    }

    .message-description {
      font-size: 14px;
      color: var(--el-text-color-secondary);
      line-height: 1.6;
    }
  }
}
</style>

