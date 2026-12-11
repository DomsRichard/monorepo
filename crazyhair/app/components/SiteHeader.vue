<script setup lang="ts">
import type { IconName } from '~/utils/icons'

defineProps<{ name: string; icon: IconName }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <header class="site-header">
    <div class="wrap">
      <NuxtLink class="brand" :to="localePath('/')" :aria-label="t('header.home')">
        <span class="brand-mark"><AppIcon :name="icon" /></span>
        {{ name }}
      </NuxtLink>
      <span class="spacer" />
      <EnvBadge />
      <LangSwitcher />
    </div>
  </header>
</template>
