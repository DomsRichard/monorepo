<script setup lang="ts">
// Bouton « Appeler » : sur un smartphone, un toucher lance l'appel
import { SALON } from '~/utils/salon'

withDefaults(defineProps<{ variant?: 'big' | 'small' }>(), { variant: 'big' })
const { t } = useI18n()
</script>

<template>
  <a class="btn btn-call" :class="variant" :href="`tel:${SALON.phone.tel}`">
    <AppIcon name="phone" />
    <span>
      <span class="btn-call-label">{{ t('call.label') }}</span>
      <span class="btn-call-number">{{ SALON.phone.display }}</span>
    </span>
  </a>
</template>
