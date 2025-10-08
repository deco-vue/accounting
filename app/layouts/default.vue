<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { logout } = useAuth()
const confirmationStore = useConfirmationStore()

const store = useStore()

  const links = [[{
    label: 'Home',
    icon: 'i-lucide-house',
    to: '/'
  }, {
    label: 'Drivers',
    icon: 'i-lucide-users',
    to: '/drivers'
  },{
    label: 'Invoices',
    icon: 'i-lucide-folder',
    children: [{
      label: 'Invoice Batches',
      to: '/invoice-batches',
      icon: 'i-lucide-file'
    },{
      label: 'All Invoices',
      to: '/invoices',
      icon: 'i-lucide-file'
    },{
      label: 'Collections',
      to: '/collections',
      icon: 'i-lucide-file'
    }]
  }, {
  label: 'Settings',
  to: '/settings',
  icon: 'i-lucide-settings',
  type: 'trigger',
  children: [{
    label: 'General',
    to: '/settings',
    exact: true
  }, {
    label: 'Members',
    to: '/settings/members'
  }, {
    label: 'Notifications',
    to: '/settings/notifications'
  }, {
    label: 'Security',
    to: '/settings/security'
  }]
}], [{
  label: 'Log Out',
  icon: 'i-lucide-log-out',
  onSelect: () => {
    handleLogOut()
  }
}]] satisfies NavigationMenuItem[][]

async function handleLogOut() {
  const confirmed = await confirmationStore.show({
    title: 'Log Out',
    message: 'Are you sure you want to log out?',
    confirmText: 'Log Out',
    cancelText: 'Cancel',
    variant: 'error'
  })
  if (confirmed) {
    logout()
    navigateTo('/login')
  }
}
</script>

<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar
      id="default"
      :collapsed="store.barCollapse"
      collapsible
      resizable
      class="transition-all duration-300 ease-in-out border-r-0"
      :ui="{
        root: 'pt-4',
        body: `px-0 ${store.barCollapse ? 'mx-2' : 'mx-0'}`,
        header: `${store.barCollapse ? 'mx-auto' : 'mx-0'}`
      }"
      @mouseenter="store.barCollapse = false"
      @mouseleave="store.barCollapse = true"
    >
      <template #header="{ collapsed }">
        <div class="flex items-center justify-center gap-2">
          <img
            src="/logo-white.svg"
            alt=""
            class="size-12"
          >
          <transition name="fade">
            <span
              v-if="!collapsed"
              class="font-bold text-2xl text-center text-white"
            >
              Quadrix
            </span>
          </transition>
        </div>
      </template>

      <template #default="{ collapsed }">
        <UNavigationMenu
          :collapsed="collapsed"
          :items="links[0]"
          orientation="vertical"
          tooltip
          color="neutral"
          popover
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="links[1]"
          orientation="vertical"
          tooltip
          class="mt-auto"
        />
      </template>
    </UDashboardSidebar>

    <slot />
    <NotificationsSlideover />
    <ModalsConfimation />
  </UDashboardGroup>
</template>
