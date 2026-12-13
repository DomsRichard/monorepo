<script setup lang="ts">
// Admin : photos des prestations (ajout depuis le téléphone, légende, type, ordre, couverture, suppression)
import { SERVICES, type ServiceKey, type PhotoKind } from '~~/shared/services'
import { resizeImage } from '~/utils/resizeImage'

definePageMeta({ middleware: 'admin' })

const { t } = useI18n()
const localePath = useLocalePath()
useSeoMeta({ title: () => `${t('admin.photos.title')} · CrazyHair`, robots: 'noindex, nofollow' })

const { data: photos, refresh, error } = await useFetch('/api/admin/photos', { default: () => [] })
watch(error, (e) => {
  if (e?.statusCode === 401) navigateTo(localePath('/admin/login'))
})

const service = ref<ServiceKey>('cut')
const list = computed(() => photos.value.filter((p) => p.service === service.value))
const countOf = (s: ServiceKey) => photos.value.filter((p) => p.service === s).length

// ---------- Ajout ----------
const kind = ref<PhotoKind>('work')
const caption = ref('')
const progress = ref<{ done: number; total: number } | null>(null)
const status = ref<'idle' | 'ok' | 'error'>('idle')
const lastCount = ref(0)
const fileInput = ref<HTMLInputElement>()

async function onFiles(e: Event) {
  const files = [...((e.target as HTMLInputElement).files ?? [])]
  if (!files.length) return
  // Fixés au début : changer d'onglet pendant l'envoi ne doit pas déplacer les photos
  const target = { service: service.value, kind: kind.value, caption: caption.value }
  status.value = 'idle'
  progress.value = { done: 0, total: files.length }
  let ok = 0
  let done = 0
  let failed = false
  for (const file of files) {
    try {
      const r = await resizeImage(file)
      const ext = r.type === 'image/webp' ? 'webp' : 'jpg'
      const form = new FormData()
      form.append('service', target.service)
      form.append('kind', target.kind)
      form.append('caption', target.caption)
      form.append('width', String(r.width))
      form.append('height', String(r.height))
      form.append('image', r.image, `photo.${ext}`)
      form.append('thumb', r.thumb, `thumb.${ext}`)
      await $fetch('/api/admin/photos', { method: 'POST', body: form })
      ok++
    } catch {
      failed = true
    }
    done++
    progress.value = { done, total: files.length }
  }
  progress.value = null
  lastCount.value = ok
  status.value = failed ? 'error' : 'ok'
  caption.value = ''
  if (fileInput.value) fileInput.value.value = ''
  await refresh()
}

// ---------- Modifications ----------
const busy = ref<number | null>(null)
async function patch(id: number, body: Record<string, unknown>) {
  busy.value = id
  try {
    await $fetch(`/api/admin/photos/${id}`, { method: 'PATCH', body })
    await refresh()
  } catch {
    status.value = 'error'
  } finally {
    busy.value = null
  }
}
async function remove(id: number) {
  if (!confirm(t('admin.photos.confirmDelete'))) return
  busy.value = id
  try {
    await $fetch(`/api/admin/photos/${id}`, { method: 'DELETE' })
    await refresh()
  } finally {
    busy.value = null
  }
}
</script>

<template>
  <SiteHeader name="CrazyHair" icon="scissors" />

  <main class="wrap admin">
    <AdminBar :title="t('admin.photos.title')" />

    <p v-if="error && error.statusCode !== 401" class="form-status ko" role="alert">{{ t('admin.loadError') }}</p>

    <div class="admin-tabs" role="tablist">
      <button
        v-for="s in SERVICES" :key="s" type="button" role="tab"
        :aria-selected="service === s" :class="{ active: service === s }" :disabled="!!progress" @click="service = s"
      >
        {{ t(`services.${s}.title`) }} <span class="count">{{ countOf(s) }}</span>
      </button>
    </div>

    <!-- Ajout -->
    <section class="card admin-section">
      <h2>{{ t('admin.photos.add') }} · {{ t(`services.${service}.title`) }}</h2>
      <p class="admin-help">{{ t('admin.photos.help') }}</p>
      <p class="admin-help photo-consent">{{ t('admin.photos.consent') }}</p>
      <div class="photo-upload">
        <label class="field">
          {{ t('admin.photos.kind') }}
          <select v-model="kind" class="time-select">
            <option value="work">{{ t('admin.photos.kindWork') }}</option>
            <option value="ambiance">{{ t('admin.photos.kindAmbiance') }}</option>
          </select>
        </label>
        <label class="field">
          {{ t('admin.photos.caption') }}
          <input v-model="caption" type="text" maxlength="120" :placeholder="t('admin.photos.captionPlaceholder')">
        </label>
        <label class="btn photo-pick" :class="{ disabled: progress }">
          <AppIcon name="sparkles" /> {{ t('admin.photos.add') }}
          <input ref="fileInput" type="file" accept="image/*" multiple hidden :disabled="!!progress" @change="onFiles">
        </label>
      </div>
      <p v-if="progress" class="form-status" role="status">{{ t('admin.photos.uploading', progress) }}</p>
      <p v-if="status === 'ok'" class="form-status ok" role="status">{{ t('admin.photos.uploaded', { count: lastCount }) }}</p>
      <p v-if="status === 'error'" class="form-status ko" role="alert">{{ t('admin.photos.uploadError') }}</p>
    </section>

    <!-- Liste -->
    <p v-if="!list.length" class="admin-empty">{{ t('admin.photos.empty') }}</p>
    <ul class="photo-grid">
      <li v-for="(p, i) in list" :key="p.id" class="card photo-item" :class="{ cover: p.isCover }">
        <div class="photo-thumb">
          <img :src="`/api/photos/${p.id}?size=thumb`" :alt="p.caption" loading="lazy">
          <span v-if="p.isCover" class="photo-cover-badge">★ {{ t('admin.photos.cover') }}</span>
        </div>
        <input
          class="photo-caption" type="text" maxlength="120" :value="p.caption"
          :placeholder="t('admin.photos.captionPlaceholder')" :aria-label="t('admin.photos.caption')"
          @change="patch(p.id, { caption: ($event.target as HTMLInputElement).value })"
        >
        <select
          class="time-select" :value="p.kind" :aria-label="t('admin.photos.kind')"
          @change="patch(p.id, { kind: ($event.target as HTMLSelectElement).value })"
        >
          <option value="work">{{ t('admin.photos.kindWork') }}</option>
          <option value="ambiance">{{ t('admin.photos.kindAmbiance') }}</option>
        </select>
        <div class="photo-actions">
          <button class="btn btn-outline small" type="button" :disabled="i === 0 || busy === p.id" :aria-label="t('admin.photos.up')" @click="patch(p.id, { move: 'up' })">↑</button>
          <button class="btn btn-outline small" type="button" :disabled="i === list.length - 1 || busy === p.id" :aria-label="t('admin.photos.down')" @click="patch(p.id, { move: 'down' })">↓</button>
          <button v-if="!p.isCover" class="btn btn-outline small" type="button" :disabled="busy === p.id" @click="patch(p.id, { cover: true })">★ {{ t('admin.photos.makeCover') }}</button>
          <button class="btn btn-danger small" type="button" :disabled="busy === p.id" @click="remove(p.id)">{{ t('admin.messages.delete') }}</button>
        </div>
      </li>
    </ul>
  </main>
</template>
