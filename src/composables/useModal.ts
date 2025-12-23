import { ref } from 'vue'

export interface ModalOptions {
  title?: string
  width?: string | number
  maxHeight?: string | number
  showClose?: boolean
  showFooter?: boolean
  closeOnClickModal?: boolean
  confirmText?: string
  cancelText?: string
  onConfirm?: () => void | Promise<void>
  onCancel?: () => void
}

export function useModal(options: ModalOptions = {}) {
  const visible = ref(false)
  const loading = ref(false)

  const open = () => {
    visible.value = true
  }

  const close = () => {
    visible.value = false
    loading.value = false
  }

  const handleConfirm = async () => {
    if (options.onConfirm) {
      loading.value = true
      try {
        await options.onConfirm()
        close()
      } catch (error) {
        console.error('Modal confirm error:', error)
      } finally {
        loading.value = false
      }
    } else {
      close()
    }
  }

  const handleCancel = () => {
    if (options.onCancel) {
      options.onCancel()
    }
    close()
  }

  return {
    visible,
    loading,
    open,
    close,
    handleConfirm,
    handleCancel,
  }
}

