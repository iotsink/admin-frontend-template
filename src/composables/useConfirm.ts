import { ElMessageBox } from 'element-plus'
import type { ElMessageBoxOptions } from 'element-plus'

export interface ConfirmOptions {
  title?: string
  message: string
  description?: string
  type?: 'warning' | 'info' | 'error' | 'success'
  confirmText?: string
  cancelText?: string
  confirmButtonType?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

/**
 * 删除确认对话框
 */
export function useDeleteConfirm() {
  return (message: string, options?: Partial<ConfirmOptions>) => {
    return ElMessageBox.confirm(
      options?.description || message,
      options?.title || '删除确认',
      {
        confirmButtonText: options?.confirmText || '确定删除',
        cancelButtonText: options?.cancelText || '取消',
        type: options?.type || 'warning',
        confirmButtonClass: 'el-button--danger',
        center: true,
        draggable: true,
        customClass: 'custom-confirm-dialog',
        dangerouslyUseHTMLString: false,
      } as ElMessageBoxOptions
    )
  }
}

/**
 * 通用确认对话框
 */
export function useConfirm() {
  return (options: ConfirmOptions) => {
    return ElMessageBox.confirm(
      options.description || options.message,
      options.title || '提示',
      {
        confirmButtonText: options.confirmText || '确定',
        cancelButtonText: options.cancelText || '取消',
        type: options.type || 'warning',
        center: true,
        draggable: true,
        customClass: 'custom-confirm-dialog',
        dangerouslyUseHTMLString: false,
        ...(options.confirmButtonType === 'danger' && {
          confirmButtonClass: 'el-button--danger',
        }),
      } as ElMessageBoxOptions
    )
  }
}

/**
 * 警告确认对话框
 */
export function useWarningConfirm() {
  return (message: string, title?: string) => {
    return ElMessageBox.confirm(
      message,
      title || '警告',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        center: true,
        draggable: true,
        customClass: 'custom-confirm-dialog',
      } as ElMessageBoxOptions
    )
  }
}

