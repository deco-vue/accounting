<script setup lang="ts">
const colorMode = useColorMode()
const { isNotificationsSlideoverOpen } = useDashboard()
defineProps<{
  title: string
}>()

function toggleMode() {
  colorMode.preference = colorMode.preference === 'light' ? 'dark' : 'light'
}
</script>

<template>
  <UDashboardNavbar :title="title">
    <template #right>
      <div class="inline-flex items-center gap-4 bg-gray-100 dark:bg-gray-800 px-4 py-3 rounded-full shadow-sm">
        <!-- Email Icon with Badge -->
        <div class="relative cursor-pointer">
          <svg
            class="w-6 h-6 text-blue-600 dark:text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <rect
              x="3"
              y="5"
              width="18"
              height="14"
              rx="2"
              stroke-width="2"
            />
            <path
              d="M3 7l9 6 9-6"
              stroke-width="2"
            />
          </svg>
          <span
            class="absolute -bottom-1 -right-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-600 dark:bg-red-500 rounded-full border-2 border-gray-100 dark:border-gray-800"
          >1</span>
        </div>

        <!-- Lightning Icon -->
        <div class="cursor-pointer">
          <svg
            class="w-6 h-6 text-purple-600 dark:text-purple-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <!-- Warning Triangle Icon -->
        <div class="cursor-pointer">
          <svg
            class="w-6 h-6 text-red-600 dark:text-red-500"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L2 20h20L12 2zm0 5.5l6.5 11h-13L12 7.5z" />
            <circle
              cx="12"
              cy="16"
              r="1"
              fill="white"
            />
            <path
              d="M12 10v4"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <!-- Bell Icon with Badge -->
        <div class="relative cursor-pointer">
          <svg
            class="w-6 h-6 text-gray-900 dark:text-gray-100"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span
            class="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-600 dark:bg-red-500 rounded-full border-2 border-gray-100 dark:border-gray-800"
          >1</span>
        </div>

        <!-- User Icon -->
        <div class="cursor-pointer">
          <svg
            class="w-6 h-6 text-purple-600 dark:text-purple-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <!-- Settings Icon -->
        <div class="cursor-pointer">
          <svg
            class="w-6 h-6 text-gray-700 dark:text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>

      <UButton
        :icon="colorMode.value === 'dark' ? 'lucide:sun' : 'lucide:moon'"
        variant="ghost"
        color="neutral"
        @click="toggleMode"
      />

      <UTooltip text="Notifications" :shortcuts="['N']">
        <UButton
          :collapsed="false"
          color="neutral"
          variant="ghost"
          square
          @click="isNotificationsSlideoverOpen = true"
        >
          <UChip color="error" inset>
            <UIcon name="i-lucide-bell" class="size-5 shrink-0" />
          </UChip>
        </UButton>
      </UTooltip>

      <UiUserMenu :collapsed="true" />
    </template>
  </UDashboardNavbar>
</template>
