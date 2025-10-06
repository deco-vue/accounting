<template>
  <div class="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] dark:from-[#020617] dark:via-[#0f172a] dark:to-[#020617] transition-colors duration-300">
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left Side - Globe Image -->
        <div class="hidden lg:flex items-center justify-center">
          <div class="relative w-full max-w-md">
            <img
              src="/globe.png"
              alt="Globe"
              class="w-full h-auto opacity-80 dark:opacity-60 drop-shadow-2xl"
            >
            <div class="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-3xl" />
          </div>
        </div>

        <!-- Right Side - Login Form -->
        <div class="w-full max-w-md mx-auto">
          <div class="bg-[#1e293b]/80 dark:bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/10">
            <!-- Avatar -->
            <div class="flex justify-center mb-6">
              <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <Icon
                  name="heroicons:user"
                  class="w-10 h-10 text-white"
                />
              </div>
            </div>

            <!-- Title -->
            <div class="text-center mb-8">
              <h1 class="text-2xl font-bold text-white mb-2">
                Welcome to Lorem ipsum
              </h1>
              <p class="text-gray-400 text-sm">
                Please enter your login and password to log in
              </p>
            </div>

            <!-- Form -->
            <UForm
              :validate="validate"
              :state="state"
              class="space-y-5"
              @submit="onSubmit"
            >
              <!-- Login Input -->
              <UFormField
                label="Username"
                name="username"
                :ui="{ label: 'text-white' }"
              >
                <UInput
                  v-model="state.username"
                  placeholder="Write..."
                  class="w-full"
                />
              </UFormField>

              <!-- Password Input -->
              <UFormField
                label="Password"
                name="password"
                :ui="{ label: 'text-white' }"
              >
                <UInput
                  v-model="state.password"
                  type="password"
                  placeholder="************"
                  class="w-full"
                />
              </UFormField>

              <!-- Login Button -->
              <UButton
                type="submit"
                class="w-full flex justify-center items-center"
                size="lg"
                :ui="{ base: 'text-white' }"
                :loading="loading"
              >
                Login
              </UButton>
            </UForm>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '@nuxt/ui'
import type { LoginState } from '~/types'
import { useAuth } from '~/composables/useAuth'

definePageMeta({
  layout: 'login'
})
const { login } = useAuth()

const state = reactive<LoginState>({
  username: '',
  password: ''
})

const loading = ref<boolean>(false)

function validate(state: LoginState): FormError[] {
  const errors = []
  if (!state.username)
    errors.push({ name: 'username', message: 'Required' })
  if (!state.password)
    errors.push({ name: 'password', message: 'Required' })
  return errors
}

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<typeof state>) {
  if (!validate.length)
    return
  try {
    loading.value = true
    await login(event.data)
    await navigateTo('/')
    toast.add({
      title: 'Success!',
      description: 'Your request was completed successfully.',
      icon: 'i-lucide-check-circle',
      color: 'success',
      progress: false
    })
  } catch {
    toast.add({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      icon: 'i-lucide-wifi',
      progress: false
    })
  } finally {
    loading.value = false
  }
}
</script>
