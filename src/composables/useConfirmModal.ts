import { ref } from 'vue'

export interface ConfirmModalOptions {
  type?: 'info' | 'success' | 'warning' | 'error' | 'question'
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  showClose?: boolean
  closeOnClickModal?: boolean
  onConfirm?: () => void | Promise<void>
  onCancel?: () => void
}

export function useConfirmModal(options: ConfirmModalOptions = {}) {
  const visible = ref(false)
  const loading = ref(false)
  const config = ref<ConfirmModalOptions>({
    type: 'warning',
    title: '确认操作',
    message: '',
    confirmText: '确定',
    cancelText: '取消',
    showClose: true,
    closeOnClickModal: true,
    ...options,
  })

  const open = (customOptions?: ConfirmModalOptions) => {
    if (customOptions) {
      config.value = { ...config.value, ...customOptions }
    }
    visible.value = true
  }

  const close = () => {
    visible.value = false
    loading.value = false
  }

  const handleConfirm = async () => {
    const onConfirm = config.value.onConfirm
    if (onConfirm) {
      loading.value = true
      try {
        await onConfirm()
        close()
      } catch (error) {
        console.error('Confirm error:', error)
        loading.value = false
      }
    } else {
      close()
    }
  }

  const handleCancel = () => {
    if (config.value.onCancel) {
      config.value.onCancel()
    }
    close()
  }

  return {
    visible,
    loading,
    config,
    open,
    close,
    handleConfirm,
    handleCancel,
  }
}

