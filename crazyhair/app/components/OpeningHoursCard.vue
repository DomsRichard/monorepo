<script setup lang="ts">
// Carte « Horaires » : semaine en cours (exceptions comprises), lue en base à chaque visite
import { weekdayName, formatPeriod, formatRanges } from '~/utils/days'

const { t, locale } = useI18n()
const { data } = await useFetch('/api/hours', { key: 'hours' })

const status = computed(() => {
  const now = data.value?.now
  if (!now) return null
  if (now.open) return { open: true, text: t('hours.openUntil', { time: now.until }) }
  if (now.opensAt) return { open: false, text: t('hours.opensAt', { time: now.opensAt }) }
  return { open: false, text: t('hours.closedNow') }
})
</script>

<template>
  <article class="card hours-card">
    <div class="card-icon"><AppIcon name="clock" /></div>
    <h3>{{ t('info.hours') }}</h3>

    <p v-if="!data?.configured">{{ t('info.soon') }}</p>
    <template v-else>
      <p v-if="status" class="hours-now" :class="status.open ? 'open' : 'closed'">
        <span class="hours-dot" />{{ status.text }}
      </p>
      <ul class="hours-week">
        <li v-for="d in data.days" :key="d.date" :class="{ today: d.today, exception: d.exception }">
          <span class="hours-day">{{ weekdayName(locale, d.weekday, 'short') }}</span>
          <span>
            {{ d.ranges.length ? formatRanges(d.ranges) : t('hours.closed') }}
            <small v-if="d.label" class="hours-label">{{ d.label }}</small>
          </span>
        </li>
      </ul>
      <p v-for="u in data.upcoming" :key="u.startDate" class="hours-upcoming">
        <strong>{{ u.label || (u.ranges.length ? t('hours.special') : t('hours.closedPeriod')) }}</strong> ·
        {{ formatPeriod(locale, u.startDate, u.endDate) }}
        <template v-if="u.ranges.length"> · {{ formatRanges(u.ranges) }}</template>
        <template v-else-if="u.label"> · {{ t('hours.closed') }}</template>
      </p>
    </template>
  </article>
</template>
