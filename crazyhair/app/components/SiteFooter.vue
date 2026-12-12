<script setup lang="ts">
defineProps<{ name: string; tagline?: string }>()

const { t } = useI18n()
const localePath = useLocalePath()
const version = useRuntimeConfig().public.appVersion
const short = version.length > 12 ? version.slice(0, 7) : version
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
        <span>{{ t('footer.version') }} <code :title="version">{{ short }}</code></span>
      </span>
    </div>
  </footer>
</template>
