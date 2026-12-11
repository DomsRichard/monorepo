<script setup lang="ts">
// Boutons FR / DE : même page, dans l'autre langue (le choix est retenu par un cookie)
const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <nav class="lang-switch" :aria-label="t('header.language')">
    <NuxtLink
      v-for="l in locales"
      :key="l.code"
      :to="switchLocalePath(l.code)"
      :class="{ active: l.code === locale }"
      :aria-current="l.code === locale ? 'true' : undefined"
      :lang="l.language"
      :title="l.name"
    >
      {{ l.code.toUpperCase() }}
    </NuxtLink>
  </nav>
</template>
