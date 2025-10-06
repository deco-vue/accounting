<template>
  <UModal
    v-model:open="confirmationStore.isOpen"
    :close="true"
  >
    <template #header>
      <div class="flex items-center gap-2">
        <Icon
          :name="iconName"
          :class="iconClass"
          class="text-3xl"
          aria-hidden="true"
        />
        <h3
          id="modal-title"
          class="text-lg font-semibold leading-6 text-gray-900 dark:text-white"
        >
          {{ confirmationStore.title }}
        </h3>
      </div>
    </template>

    <template #body>
      <p
        id="modal-description"
        class="text-sm text-gray-500 dark:text-gray-400"
      >
        {{ confirmationStore.message }}
      </p>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-3">
        <UButton
          :label="confirmationStore.cancelText"
          color="neutral"
          class="cursor-pointer"
          @click="confirmationStore.cancel()"
        />
        <UButton
          :label="confirmationStore.confirmText"
          :color="buttonColor"
          class="cursor-pointer"
          @click="confirmationStore.confirm()"
        />
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
const confirmationStore = useConfirmationStore()

const iconName = computed(() => {
  switch (confirmationStore.variant) {
    case 'success': return 'i-heroicons-check-circle'
    case 'error': return 'i-heroicons-x-circle'
    case 'info': return 'i-heroicons-information-circle'
    default: return 'i-heroicons-exclamation-triangle'
  }
})

const iconClass = computed(() => {
  switch (confirmationStore.variant) {
    case 'success': return 'text-green-500'
    case 'error': return 'text-red-500'
    case 'info': return 'text-blue-500'
    default: return 'text-amber-500'
  }
})

const buttonColor = computed(() => {
  switch (confirmationStore.variant) {
    case 'success': return 'success'
    case 'error': return 'error'
    case 'info': return 'info'
    default: return 'warning'
  }
})
</script>
