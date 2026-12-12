<script setup lang="ts">
// Carte « deux clics » : rien n'est chargé depuis Google tant que le visiteur ne clique pas
import { mapEmbedUrl } from '~/utils/salon'

const { t } = useI18n()
const visible = ref(false)
</script>

<template>
  <div class="salon-map">
    <iframe
      v-if="visible"
      class="map-frame"
      :src="mapEmbedUrl"
      :title="t('info.mapTitle')"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen
    />
    <div v-else class="map-placeholder">
      <AppIcon name="pin" />
      <p>{{ t('info.mapNotice') }}</p>
      <button class="btn btn-outline" type="button" @click="visible = true">{{ t('info.showMap') }}</button>
    </div>
  </div>
</template>
