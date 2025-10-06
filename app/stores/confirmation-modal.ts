export const useConfirmationStore = defineStore('confirmation', () => {
  const isOpen = ref(false)
  const title = ref('')
  const message = ref('')
  const confirmText = ref('Yes')
  const cancelText = ref('No')
  const variant = ref<'success' | 'warning' | 'error' | 'info'>('warning')
  const resolvePromise = ref<((value: boolean) => void) | null>(null)

  const show = (options: {
    title?: string
    message?: string
    confirmText?: string
    cancelText?: string
    variant?: 'success' | 'warning' | 'error' | 'info'
  } = {}) => {
    title.value = options.title || 'Confirmation'
    message.value = options.message || 'Are you sure?'
    confirmText.value = options.confirmText || 'Yes'
    cancelText.value = options.cancelText || 'No'
    variant.value = options.variant || 'warning'
    isOpen.value = true

    return new Promise<boolean>((resolve) => {
      resolvePromise.value = resolve
    })
  }

  const confirm = () => {
    isOpen.value = false
    resolvePromise.value?.(true)
    resolvePromise.value = null
  }

  const cancel = () => {
    isOpen.value = false
    resolvePromise.value?.(false)
    resolvePromise.value = null
  }

  return {
    isOpen,
    title,
    message,
    confirmText,
    cancelText,
    variant,
    show,
    confirm,
    cancel
  }
})
