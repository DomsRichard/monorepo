<script setup lang="ts">
defineProps<{ name: string; tagline?: string }>()

const { t } = useI18n()
const localePath = useLocalePath()
const { appVersion: version, appCommit } = useRuntimeConfig().public
// Commit exact au survol de la souris (utile pour savoir quel code tourne)
const commit = appCommit.length > 12 ? appCommit.slice(0, 7) : appCommit
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <span>© {{ year }} {{ name }}<template v-if="tagline"> · {{ tagline }}</template></span>
      <span class="footer-links">
        <NuxtLink :to="localePath('privacy')">{{ t('footer.privacy') }}</NuxtLink>
        <!-- Accès discret à l'espace admin (rel nofollow : les moteurs de recherche ne le suivent pas) -->
        <NuxtLink class="footer-admin" :to="localePath('/admin')" rel="nofollow">{{ t('footer.admin') }}</NuxtLink>
        <span>{{ t('footer.version') }} <span :title="`Commit ${commit}`">{{ version }}</span></span>
      </span>
    </div>
  </footer>
</template>
