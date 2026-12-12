<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { loggedIn, fetch: refreshSession } = useUserSession()

useSeoMeta({ title: () => `${t('admin.login.title')} · CrazyHair`, robots: 'noindex, nofollow' })

// Déjà connecté : directement aux messages
if (loggedIn.value) await navigateTo(localePath('/admin'))

const form = reactive({ username: '', password: '' })
const status = ref<'idle' | 'sending' | 'error' | 'locked'>('idle')

async function submit() {
  status.value = 'sending'
  try {
    await $fetch('/api/admin/login', { method: 'POST', body: form })
    await refreshSession()
    await navigateTo(localePath('/admin'))
  } catch (err: unknown) {
    const code = (err as { statusCode?: number }).statusCode
    status.value = code === 429 ? 'locked' : 'error'
    form.password = ''
  }
}
</script>

<template>
  <SiteHeader name="CrazyHair" icon="scissors" />

  <main class="wrap admin admin-login">
    <form class="form card" @submit.prevent="submit">
      <h1>{{ t('admin.login.title') }}</h1>
      <label class="field">
        {{ t('admin.login.username') }}
        <input v-model="form.username" name="username" autocomplete="username" autocapitalize="none" required>
      </label>
      <label class="field">
        {{ t('admin.login.password') }}
        <input v-model="form.password" name="password" type="password" autocomplete="current-password" required>
      </label>
      <button class="btn" type="submit" :disabled="status === 'sending'">{{ t('admin.login.submit') }}</button>
      <p v-if="status === 'error'" class="form-status ko" role="alert">{{ t('admin.login.error') }}</p>
      <p v-if="status === 'locked'" class="form-status ko" role="alert">{{ t('admin.login.locked') }}</p>
    </form>
  </main>
</template>
