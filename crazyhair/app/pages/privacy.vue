<script setup lang="ts">
// Déclaration de confidentialité (nLPD) : /datenschutz en allemand, /fr/confidentialite en français
definePageMeta({
  i18n: { paths: { de: '/datenschutz', fr: '/confidentialite' } },
})

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => `${t('privacy.title')} · CrazyHair`,
  robots: 'noindex', // page utile aux visiteurs, inutile dans Google
})

const sections = ['data', 'purpose', 'recipients', 'errors', 'retention', 'cookies', 'rights'] as const
</script>

<template>
  <SiteHeader name="CrazyHair" icon="scissors" />

  <main class="wrap prose">
    <NuxtLink class="back" :to="localePath('/')">← {{ t('privacy.back') }}</NuxtLink>
    <h1>{{ t('privacy.title') }}</h1>
    <p class="lead">{{ t('privacy.intro') }}</p>

    <h2>{{ t('privacy.controller.title') }}</h2>
    <p class="address">
      {{ t('privacy.controller.name') }}<br>
      {{ t('privacy.controller.address') }}<br>
      {{ t('privacy.controller.email') }}
    </p>

    <template v-for="s in sections" :key="s">
      <h2>{{ t(`privacy.${s}.title`) }}</h2>
      <p>{{ t(`privacy.${s}.text`) }}</p>
    </template>

    <p class="updated">{{ t('privacy.updated') }}</p>
  </main>

  <SiteFooter name="CrazyHair" :tagline="t('footer.tagline')" />
</template>
