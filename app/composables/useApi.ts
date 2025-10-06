export async function apiFetch<T>(url: string, options: any = {}, headers: any = {}) {
  try {
    const config = useRuntimeConfig()
    const token = useCookie('token')

    return await $fetch<T>(`${config.public.apiBase}${url}`, {
      headers: {
        Authorization: token.value ? `Bearer ${token.value}` : undefined,
        ...headers
      },
      ...options
    })
  } catch (error) {
    console.error('API Fetch Error:', error)
    throw error
  }
}
