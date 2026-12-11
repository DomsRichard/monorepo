<script setup lang="ts">
// Attributs de langue de la page (<html lang="fr-CH">, liens hreflang vers l'autre langue)
const localeHead = useLocaleHead()
useHead(() => ({
  htmlAttrs: { lang: localeHead.value.htmlAttrs.lang },
  link: [...(localeHead.value.link ?? [])],
  meta: [...(localeHead.value.meta ?? [])],
}))
</script>

<template>
  <div class="page">
    <NuxtPage />
  </div>
</template>
