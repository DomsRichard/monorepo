<script setup lang="ts">
// Admin : horaires habituels (7 jours) + exceptions (vacances, jours fériés, horaires spéciaux)
import { validRanges } from '~~/shared/schemas/hours'
import { toEdit, fromEdit, type EditRanges } from '~/utils/hoursEdit'
import { weekdayName, formatDay, formatRanges } from '~/utils/days'

definePageMeta({ middleware: 'admin' })

const { t, locale } = useI18n()
const localePath = useLocalePath()
useSeoMeta({ title: () => `${t('admin.hours.title')} · CrazyHair`, robots: 'noindex, nofollow' })

const { data, refresh, error } = await useFetch('/api/admin/hours')

watch(error, (e) => {
  if (e?.statusCode === 401) navigateTo(localePath('/admin/login'))
})

// ---------- Horaires habituels ----------
const week = ref<(EditRanges & { weekday: number })[]>([])
watch(
  () => data.value?.weekly,
  (weekly) => {
    if (!weekly) return
    // Première saisie : lundi → samedi proposés ouverts, dimanche fermé
    const fresh = !data.value?.configured
    week.value = weekly.map((w) => ({ weekday: w.weekday, ...toEdit(w, fresh && w.weekday < 7) }))
  },
  { immediate: true },
)
const weekInvalid = computed(() => week.value.map((d) => !validRanges(fromEdit(d))))
const weekStatus = ref<'idle' | 'saving' | 'saved' | 'error' | 'invalid'>('idle')

async function saveWeek() {
  if (weekInvalid.value.some(Boolean)) {
    weekStatus.value = 'invalid'
    return
  }
  weekStatus.value = 'saving'
  try {
    await $fetch('/api/admin/hours/weekly', {
      method: 'PUT',
      body: { days: week.value.map((d) => ({ weekday: d.weekday, ...fromEdit(d) })) },
    })
    await refresh()
    weekStatus.value = 'saved'
  } catch {
    weekStatus.value = 'error'
  }
}

// ---------- Exceptions ----------
const today = computed(() => data.value?.today ?? '')
const ex = reactive({ startDate: '', endDate: '', label: '', ranges: toEdit(null, false) })
watch(today, (d) => { if (d && !ex.startDate) { ex.startDate = d; ex.endDate = d } }, { immediate: true })
// La date de fin suit la date de début si elle devient plus tôt
watch(() => ex.startDate, (s) => { if (s && (!ex.endDate || ex.endDate < s)) ex.endDate = s })

const exStatus = ref<'idle' | 'saving' | 'error' | 'invalid' | 'overlap'>('idle')

async function addException() {
  const ranges = fromEdit(ex.ranges)
  if (!ex.startDate || !ex.endDate || ex.endDate < ex.startDate || !validRanges(ranges)) {
    exStatus.value = 'invalid'
    return
  }
  exStatus.value = 'saving'
  try {
    await $fetch('/api/admin/hours/exceptions', {
      method: 'POST',
      body: { startDate: ex.startDate, endDate: ex.endDate, label: ex.label, ...ranges },
    })
    ex.label = ''
    ex.ranges = toEdit(null, false)
    await refresh()
    exStatus.value = 'idle'
  } catch (err: unknown) {
    exStatus.value = (err as { statusCode?: number }).statusCode === 409 ? 'overlap' : 'error'
  }
}

async function removeException(id: number) {
  if (!confirm(t('admin.hours.confirmDelete'))) return
  try {
    await $fetch(`/api/admin/hours/exceptions/${id}`, { method: 'DELETE' })
    await refresh()
  } catch {
    exStatus.value = 'error'
  }
}

function exceptionRanges(e: { open1: string | null; close1: string | null; open2: string | null; close2: string | null }) {
  const r = [] as { open: string; close: string }[]
  if (e.open1 && e.close1) r.push({ open: e.open1, close: e.close1 })
  if (e.open2 && e.close2) r.push({ open: e.open2, close: e.close2 })
  return r
}
</script>

<template>
  <SiteHeader name="CrazyHair" icon="scissors" />

  <main class="wrap admin">
    <AdminBar :title="t('admin.hours.title')" />

    <p v-if="error && error.statusCode !== 401" class="form-status ko" role="alert">{{ t('admin.loadError') }}</p>

    <template v-if="data">
      <!-- Horaires habituels -->
      <section class="card admin-section">
        <h2>{{ t('admin.hours.weekly') }}</h2>
        <p class="admin-help">{{ t('admin.hours.weeklyHelp') }}</p>
        <ul class="week-edit">
          <li v-for="(d, i) in week" :key="d.weekday">
            <span class="week-day">{{ weekdayName(locale, d.weekday) }}</span>
            <AdminRanges v-model="week[i]!" :invalid="weekInvalid[i]" />
          </li>
        </ul>
        <div class="admin-actions">
          <button class="btn" type="button" :disabled="weekStatus === 'saving'" @click="saveWeek">
            {{ t('admin.hours.save') }}
          </button>
          <span v-if="weekStatus === 'saved'" class="form-status ok" role="status">{{ t('admin.hours.saved') }}</span>
          <span v-if="weekStatus === 'invalid'" class="form-status ko" role="alert">{{ t('admin.hours.invalid') }}</span>
          <span v-if="weekStatus === 'error'" class="form-status ko" role="alert">{{ t('admin.actionError') }}</span>
        </div>
      </section>

      <!-- Exceptions -->
      <section class="card admin-section">
        <h2>{{ t('admin.hours.exceptions') }}</h2>
        <p class="admin-help">{{ t('admin.hours.exceptionsHelp') }}</p>

        <ul v-if="data.exceptions.length" class="exception-list">
          <li v-for="e in data.exceptions" :key="e.id">
            <span>
              <strong>{{ formatDay(locale, e.startDate, true) }}</strong>
              <template v-if="e.endDate !== e.startDate"> → <strong>{{ formatDay(locale, e.endDate, true) }}</strong></template>
            </span>
            <span class="exception-what">
              {{ exceptionRanges(e).length ? formatRanges(exceptionRanges(e)) : t('hours.closed') }}
              <small v-if="e.label" class="hours-label">{{ e.label }}</small>
            </span>
            <button class="btn btn-danger small" type="button" @click="removeException(e.id)">
              {{ t('admin.messages.delete') }}
            </button>
          </li>
        </ul>
        <p v-else class="admin-empty">{{ t('admin.hours.noExceptions') }}</p>

        <form class="exception-form" @submit.prevent="addException">
          <h3>{{ t('admin.hours.addException') }}</h3>
          <div class="exception-dates">
            <label class="field">
              {{ t('admin.hours.startDate') }}
              <input v-model="ex.startDate" type="date" :min="today" required>
            </label>
            <label class="field">
              {{ t('admin.hours.endDate') }}
              <input v-model="ex.endDate" type="date" :min="ex.startDate || today" required>
            </label>
            <label class="field">
              {{ t('admin.hours.label') }}
              <input v-model="ex.label" type="text" maxlength="60" :placeholder="t('admin.hours.labelPlaceholder')">
            </label>
          </div>
          <AdminRanges v-model="ex.ranges" />
          <div class="admin-actions">
            <button class="btn" type="submit" :disabled="exStatus === 'saving'">{{ t('admin.hours.add') }}</button>
            <span v-if="exStatus === 'invalid'" class="form-status ko" role="alert">{{ t('admin.hours.invalid') }}</span>
            <span v-if="exStatus === 'overlap'" class="form-status ko" role="alert">{{ t('admin.hours.overlap') }}</span>
            <span v-if="exStatus === 'error'" class="form-status ko" role="alert">{{ t('admin.actionError') }}</span>
          </div>
        </form>
      </section>
    </template>
  </main>
</template>
