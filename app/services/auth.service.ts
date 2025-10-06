import { apiFetch } from '~/composables/useApi'

export function login(payload: { username: string, password: string }) {
  return apiFetch<{ access: string, user: any }>('/api/v1/api/token/', {
    method: 'POST',
    body: payload
  })
}

export function getCurrentUser() {
  return apiFetch<any>('/api/v1/api/token/getme/', {
    method: 'GET'
  })
}
