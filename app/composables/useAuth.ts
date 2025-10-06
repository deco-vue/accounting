import { getCurrentUser, login as loginApi } from '@/services/auth.service'

export function useAuth() {
  const token = useCookie<string | null>('token', { maxAge: 60 * 60 * 24 * 7 })
  const user: any = useState('auth-user', () => null)

  const login = async (payload: { username: string, password: string }) => {
    const res = await loginApi(payload)
    token.value = res.access
  }

  const fetchUser = async () => {
    if (!token.value)
      return
    try {
      user.value = await getCurrentUser()
    } catch (e: any) {
      logout()
      console.log(e)
    }
  }

  function logout() {
    token.value = null
    user.value = null
    window.location.href = '/'
  }

  return {
    user,
    token,
    login,
    logout,
    fetchUser,
    isLoggedIn: computed(() => !!user.value)
  }
}
