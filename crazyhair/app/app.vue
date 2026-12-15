<script setup lang="ts">
// Attributs de langue de la page (<html lang="fr-CH">, liens hreflang vers l'autre langue)
const localeHead = useLocaleHead()
useHead(() => ({
  // translate="no" + « notranslate » : le navigateur ne propose pas de traduire la page.
  // Le site existe déjà en DE et FR ; une traduction automatique donnait des absurdités (« Do » → « Faire »).
  htmlAttrs: { lang: localeHead.value.htmlAttrs.lang, translate: 'no' },
  link: [...(localeHead.value.link ?? [])],
  meta: [...(localeHead.value.meta ?? []), { name: 'google', content: 'notranslate' }],
}))

// Aperçu de partage (Open Graph) commun à toutes les pages. Les réseaux exigent une adresse complète
// pour l'image : on la construit à partir du domaine visité (QA ou PRD).
const { t } = useI18n()
const route = useRoute()
const origin = useRequestURL().origin
useSeoMeta({
  ogSiteName: 'CrazyHair',
  ogType: 'website',
  ogUrl: () => origin + route.path,
  // ?v=… : à changer quand l'image change, sinon WhatsApp & co gardent l'ancienne en cache
  ogImage: `${origin}/og-image.png?v=2`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/png',
  ogImageAlt: () => t('meta.ogImageAlt'),
  twitterCard: 'summary_large_image',
})

// Preuve de propriété pour la Google Search Console (code public, propriété https://crazyhair.upweb.ch/)
useHead({ meta: [{ name: 'google-site-verification', content: '9xueH0U75UF5rroCQSoad90RQSQdovzGf3KPnDzTYY8' }] })
</script>

<template>
  <div class="page">
    <NuxtPage />
  </div>
</template>
