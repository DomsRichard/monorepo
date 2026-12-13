<script setup lang="ts">
// Barre du haut de l'admin : onglets Messages / Horaires, utilisateur connecté, déconnexion
defineProps<{ title: string }>()

const { t } = useI18n()
const localePath = useLocalePath()
const { user, clear } = useUserSession()

async function logout() {
  await $fetch('/api/admin/logout', { method: 'POST' })
  await clear()
  // Retour à la page d'accueil du site, dans la langue en cours
  await navigateTo(localePath('/'))
}
</script>

<template>
  <nav class="admin-nav">
    <NuxtLink :to="localePath('/admin')" exact-active-class="active">{{ t('admin.nav.messages') }}</NuxtLink>
    <NuxtLink :to="localePath('/admin/hours')" exact-active-class="active">{{ t('admin.nav.hours') }}</NuxtLink>
    <NuxtLink :to="localePath('/admin/photos')" exact-active-class="active">{{ t('admin.nav.photos') }}</NuxtLink>
    <span class="spacer" />
    <span class="admin-user">{{ user?.username }}</span>
    <button class="btn btn-outline small" type="button" @click="logout">{{ t('admin.logout') }}</button>
  </nav>
  <h1 class="admin-title">{{ title }}</h1>
</template>
