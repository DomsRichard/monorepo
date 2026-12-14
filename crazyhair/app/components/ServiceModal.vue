<script setup lang="ts">
// Fenêtre d'une prestation : diaporama des photos à gauche, description détaillée à droite.
// Fermeture : croix, touche Échap ou clic à côté. Flèches du clavier ou glisser du doigt pour changer de photo.
import type { IconName } from '~/utils/icons'
import type { ServiceKey } from '~~/shared/services'

type Photo = { id: number; kind: string; caption: string; width: number; height: number }
const props = defineProps<{ service: ServiceKey | null; icon: IconName; photos: Photo[] }>()
const emit = defineEmits<{ close: [] }>()
const { t, tm, rt } = useI18n()

const index = ref(0)
const current = computed(() => props.photos[index.value] ?? null)
const includes = computed(() =>
  props.service ? (tm(`services.${props.service}.includes`) as unknown[]).map((m) => rt(m as Parameters<typeof rt>[0])) : [],
)

function go(step: number) {
  const n = props.photos.length
  if (n) index.value = (index.value + step + n) % n
}

// Glisser du doigt (mobile)
let touchX = 0
const onTouchStart = (e: TouchEvent) => { touchX = e.touches[0]?.clientX ?? 0 }
const onTouchEnd = (e: TouchEvent) => {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX
  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
}

const closeBtn = ref<HTMLButtonElement>()
let lastFocus: HTMLElement | null = null
watch(
  () => props.service,
  async (s) => {
    if (!import.meta.client) return
    if (s) {
      index.value = 0
      lastFocus = document.activeElement as HTMLElement | null
      document.documentElement.style.overflow = 'hidden' // la page derrière ne défile plus
      window.addEventListener('keydown', onKey)
      await nextTick()
      closeBtn.value?.focus()
    } else {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      lastFocus?.focus()
    }
  },
)
onBeforeUnmount(() => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="service" class="modal-backdrop" @click.self="emit('close')">
        <!-- Cadre : la croix reste en place pendant que le contenu (.modal) défile -->
        <div class="modal-frame" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
          <button ref="closeBtn" class="modal-close" type="button" :aria-label="t('services.close')" @click="emit('close')">
            <AppIcon name="close" />
          </button>
          <div class="modal service-modal">

          <!-- Diaporama -->
          <div class="slideshow" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
            <template v-if="current">
              <img :key="current.id" class="slide" :src="`/api/photos/${current.id}`" :alt="current.caption || t(`services.${service}.title`)" :width="current.width" :height="current.height">
              <span class="slide-badge">{{ current.kind === 'work' ? t('services.work') : t('services.ambiance') }}</span>
              <template v-if="photos.length > 1">
                <button class="slide-nav prev" type="button" :aria-label="t('services.prev')" @click="go(-1)">‹</button>
                <button class="slide-nav next" type="button" :aria-label="t('services.next')" @click="go(1)">›</button>
                <div class="slide-dots">
                  <button
                    v-for="(p, i) in photos" :key="p.id" type="button" :class="{ active: i === index }"
                    :aria-label="`${i + 1} / ${photos.length}`" @click="index = i"
                  />
                </div>
              </template>
            </template>
            <span v-else class="slide-empty"><AppIcon :name="icon" /></span>
          </div>
          <p v-if="current?.caption" class="slide-caption">{{ current.caption }}</p>

          <!-- Description -->
          <div class="service-detail">
            <h2 id="service-modal-title">{{ t(`services.${service}.title`) }}</h2>
            <p class="service-long">{{ t(`services.${service}.long`) }}</p>
            <h3>{{ t('services.includes') }}</h3>
            <ul class="service-includes">
              <li v-for="item in includes" :key="item"><AppIcon name="sparkles" />{{ item }}</li>
            </ul>
            <div class="service-cta">
              <p>{{ t('services.cta') }}</p>
              <CallButton />
            </div>
          </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
