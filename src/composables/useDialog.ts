import { ref } from 'vue'

export function useDialog() {
  const visible = ref(false)
  const loading = ref(false)

  function open() {
    visible.value = true
  }

  function close() {
    visible.value = false
  }

  function toggle() {
    visible.value = !visible.value
  }

  async function submit(callback: () => Promise<void>) {
    loading.value = true
    try {
      await callback()
      close()
    } finally {
      loading.value = false
    }
  }

  return {
    visible,
    loading,
    open,
    close,
    toggle,
    submit
  }
}

