<script setup lang="ts">
const { t, te } = useI18n()

const env = useRuntimeConfig().public.appEnv
const label = computed(() => (te(`env.${env}`) ? t(`env.${env}`) : env))
</script>

<template>
  <span class="env-badge" :data-env="env" :title="t('env.title')">{{ label }}</span>
</template>
