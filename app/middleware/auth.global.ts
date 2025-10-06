// middleware/auth.global.ts
import { useAuth } from '@/composables/useAuth'

export default defineNuxtRouteMiddleware(async (to) => {
  const { token, user, fetchUser } = useAuth()

  const publicPages = ['/login']

  if (publicPages.includes(to.path)) {
    if (to.path === '/login' && token.value) {
      return navigateTo('/')
    }
    return
  }

  if (!token.value) {
    return navigateTo('/login')
  }

  if (!user.value) {
    await fetchUser()
  }

  if (!user.value) {
    return navigateTo('/login')
  }

  const requiredPermissions = (to.meta.permissions as string[]) || []
  if (
    requiredPermissions.length
    && !requiredPermissions.includes(user.value.role)
  ) {
    return navigateTo('/403')
  }
})
