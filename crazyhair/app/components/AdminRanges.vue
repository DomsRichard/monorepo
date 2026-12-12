<script setup lang="ts">
// Saisie d'une journée : ouvert/fermé, une ou deux plages horaires
import type { EditRanges } from '~/utils/hoursEdit'

const model = defineModel<EditRanges>({ required: true })
defineProps<{ invalid?: boolean }>()
const { t } = useI18n()
</script>

<template>
  <div class="ranges" :class="{ invalid }">
    <label class="switch">
      <input v-model="model.open" type="checkbox">
      {{ model.open ? t('admin.hours.open') : t('hours.closed') }}
    </label>
    <template v-if="model.open">
      <span class="range">
        <input v-model="model.open1" type="time" :aria-label="t('admin.hours.from')" required>
        –
        <input v-model="model.close1" type="time" :aria-label="t('admin.hours.to')" required>
      </span>
      <span v-if="model.split" class="range">
        <input v-model="model.open2" type="time" :aria-label="t('admin.hours.from')" required>
        –
        <input v-model="model.close2" type="time" :aria-label="t('admin.hours.to')" required>
      </span>
      <label class="switch small">
        <input v-model="model.split" type="checkbox">
        {{ t('admin.hours.lunchBreak') }}
      </label>
    </template>
  </div>
</template>
