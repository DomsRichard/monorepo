<script setup lang="ts">
defineProps<{ name: string; tagline?: string }>()

const { t } = useI18n()
const version = useRuntimeConfig().public.appVersion
const short = version.length > 12 ? version.slice(0, 7) : version
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <span>© {{ year }} {{ name }}<template v-if="tagline"> · {{ tagline }}</template></span>
      <span>{{ t('footer.version') }} <code :title="version">{{ short }}</code></span>
    </div>
  </footer>
</template>
