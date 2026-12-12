<script setup lang="ts">
// Saisie d'une journée : fermé toute la journée, ou matin / après-midi chacun ouvert ou fermé
import type { EditRanges } from '~/utils/hoursEdit'

const model = defineModel<EditRanges>({ required: true })
defineProps<{ invalid?: boolean }>()
const { t } = useI18n()

// Les cases disent « fermé » : on inverse les valeurs « ouvert » du modèle
const closedDay = computed({ get: () => !model.value.open, set: (v) => (model.value.open = !v) })
const amClosed = computed({ get: () => !model.value.am, set: (v) => (model.value.am = !v) })
const pmClosed = computed({ get: () => !model.value.pm, set: (v) => (model.value.pm = !v) })
</script>

<template>
  <div class="ranges" :class="{ invalid, closed: closedDay }">
    <label class="switch">
      <input v-model="closedDay" type="checkbox">
      {{ t('admin.hours.closedDay') }}
    </label>
    <template v-if="!closedDay">
      <div class="period">
        <span class="period-name">{{ t('admin.hours.morning') }}</span>
        <span v-if="!amClosed" class="range">
          <TimeSelect v-model="model.open1" :label="`${t('admin.hours.morning')} ${t('admin.hours.from')}`" />
          –
          <TimeSelect v-model="model.close1" :label="`${t('admin.hours.morning')} ${t('admin.hours.to')}`" />
        </span>
        <span v-else class="period-closed">{{ t('hours.closed') }}</span>
        <label class="switch small">
          <input v-model="amClosed" type="checkbox">
          {{ t('admin.hours.periodClosed') }}
        </label>
      </div>
      <div class="period">
        <span class="period-name">{{ t('admin.hours.afternoon') }}</span>
        <span v-if="!pmClosed" class="range">
          <TimeSelect v-model="model.open2" :label="`${t('admin.hours.afternoon')} ${t('admin.hours.from')}`" />
          –
          <TimeSelect v-model="model.close2" :label="`${t('admin.hours.afternoon')} ${t('admin.hours.to')}`" />
        </span>
        <span v-else class="period-closed">{{ t('hours.closed') }}</span>
        <label class="switch small">
          <input v-model="pmClosed" type="checkbox">
          {{ t('admin.hours.periodClosed') }}
        </label>
      </div>
    </template>
  </div>
</template>
