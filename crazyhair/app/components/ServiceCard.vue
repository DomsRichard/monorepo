<script setup lang="ts">
// Carte d'une prestation : photo de couverture (ou icône), titre, phrase courte. Un clic ouvre la fenêtre détaillée.
import type { IconName } from '~/utils/icons'
import type { ServiceKey } from '~~/shared/services'

const props = defineProps<{
  service: ServiceKey
  icon: IconName
  cover: { id: number; caption: string } | null
  workCount: number
}>()
defineEmits<{ open: [] }>()
const { t } = useI18n()
</script>

<template>
  <button class="service-card" type="button" :aria-label="`${t(`services.${props.service}.title`)} – ${t('services.details')}`" @click="$emit('open')">
    <span class="service-media">
      <img v-if="cover" :src="`/api/photos/${cover.id}?size=thumb`" :alt="cover.caption || t(`services.${service}.title`)" loading="lazy">
      <span v-else class="service-placeholder"><AppIcon :name="icon" /></span>
    </span>
    <span class="service-body">
      <span class="service-title">{{ t(`services.${service}.title`) }}</span>
      <span class="service-text">{{ t(`services.${service}.text`) }}</span>
      <span class="service-more">{{ workCount ? t('services.seeWork') : t('services.details') }} →</span>
    </span>
  </button>
</template>
