<template>
  <div class="w-full bg-gray-50 dark:bg-gray-900 p-4">
    <!-- Tabs -->
    <div class="flex justify-between">
      <div class="flex gap-2">
        <UButton
v-for="tab in tabs"
:key="tab.id"
:label="tab.label"
:variant="tab.active ? 'solid' : 'ghost'"
          :color="tab.active ? 'primary' : 'gray'"
size="xl"
@click="activeTab = tab.id" />
      </div>

      <UButton label="New Batch" icon="i-heroicons-plus" size="xl" />
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      <div
v-for="(stat, index) in stats"
:key="index"
        class="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700 flex items-start gap-3">
        <!-- Icon -->
        <div :class="`${stat.bgColor} rounded-lg p-2.5 flex-shrink-0`">
          <component :is="stat.icon" :class="`w-6 h-6 ${stat.iconColor}`" />
        </div>

        <!-- Content -->
        <div class="flex-1 min-w-0">
          <p class="text-xs text-gray-600 dark:text-gray-400 mb-1">{{ stat.label }}</p>
          <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stat.amount }}</p>
        </div>

        <!-- View Button -->
        <button
v-if="stat.hasViewButton"
          class="px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded hover:bg-gray-200 dark:hover:bg-gray-600">
          View
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Icons - Nuxt UI ikonkalaridan foydalanish uchun
const DollarSignIcon = defineComponent({
  template: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>'
})

const CheckCircleIcon = defineComponent({
  template: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
})

const XCircleIcon = defineComponent({
  template: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'
})

const ClockIcon = defineComponent({
  template: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>'
})

const activeTab = ref('batch')

const tabs = computed(() => [
  { id: 'batch', label: 'Batch', active: activeTab.value === 'batch' },
  { id: 'all', label: 'All Invoices', active: activeTab.value === 'all' },
  { id: 'collections', label: 'Collections', active: activeTab.value === 'collections' },
  { id: 'rejected', label: 'Rejected', active: activeTab.value === 'rejected' },
  { id: 'pending', label: 'Pending Invoices', active: activeTab.value === 'pending' }
])

const stats = [
  {
    icon: DollarSignIcon,
    label: 'Total invoices rate',
    amount: '$30 000',
    bgColor: 'bg-blue-500',
    iconColor: 'text-white'
  },
  {
    icon: CheckCircleIcon,
    label: 'Paid invoices',
    amount: '$20 000',
    bgColor: 'bg-green-500',
    iconColor: 'text-white'
  },
  {
    icon: XCircleIcon,
    label: 'Cancelled invoices',
    amount: '$10 000',
    bgColor: 'bg-red-500',
    iconColor: 'text-white'
  },
  {
    icon: ClockIcon,
    label: 'Invoices awaiting closure/payment',
    amount: '382',
    bgColor: 'bg-yellow-500',
    iconColor: 'text-white',
    hasViewButton: true
  }
]
</script>