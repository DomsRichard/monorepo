<script setup lang="ts">
// Bouton « Appeler » : sur un smartphone, un toucher lance l'appel.
// Salon fermé (d'après les horaires de l'admin) : on n'empêche pas d'appeler, on informe.
// Le bouton passe en contour, une ligne indique la réouverture, et un toucher ouvre une
// petite fenêtre « Écrire un message » / « Appeler quand même ».
import { SALON } from '~/utils/salon'

// big / small : bouton rose ; link : simple lien « 079 … » (carte Rendez-vous)
const props = withDefaults(defineProps<{ variant?: 'big' | 'small' | 'link' }>(), { variant: 'big' })
const { t, locale } = useI18n()

// Même clé que la carte des horaires : une seule requête pour toute la page
const { data, refresh } = await useFetch('/api/hours', { key: 'hours' })

const closed = computed(() => {
  const now = data.value?.now
  if (!now || now.open) return null // horaires pas saisis ou salon ouvert : appel direct
  return { label: now.closedLabel, reopen: now.nextOpen ? reopenText(now.today, now.nextOpen) : null }
})

// « aujourd'hui à 13:30 », « demain à 08:30 », « mardi à 08:30 », « lundi 4.1. à 08:30 »
function reopenText(today: string, next: { date: string; time: string }) {
  const days = Math.round((Date.parse(next.date) - Date.parse(today)) / 86_400_000)
  const weekday = new Date(`${next.date}T00:00:00Z`).getUTCDay() || 7
  const when =
    days === 0 ? t('call.today')
    : days === 1 ? t('call.tomorrow')
    : days < 7 ? weekdayName(locale.value, weekday)
    : `${weekdayName(locale.value, weekday)} ${formatDay(locale.value, next.date)}`
  return t('call.reopen', { when, time: next.time })
}

const dialog = ref<HTMLDialogElement>()
const contactRequest = useState('contact-request', () => 0)

// Ouvert : le lien tel: fait son travail tout de suite (iPhone : l'appel doit partir du toucher même)
function onClick(e: MouseEvent) {
  if (!closed.value) return
  e.preventDefault()
  dialog.value?.showModal()
}

// La page peut rester ouverte longtemps : l'état est recalculé toutes les 5 minutes
// et quand on revient sur l'onglet
let timer: ReturnType<typeof setInterval> | undefined
const onVisible = () => document.visibilityState === 'visible' && refresh()
onMounted(() => {
  timer = setInterval(refresh, 5 * 60_000)
  document.addEventListener('visibilitychange', onVisible)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  document.removeEventListener('visibilitychange', onVisible)
})

function writeMessage() {
  dialog.value?.close()
  contactRequest.value++ // ContactForm s'ouvre et défile jusqu'au formulaire
}
</script>

<template>
  <span class="call-wrap" :class="variant">
    <a v-if="props.variant === 'link'" class="card-link" :href="`tel:${SALON.phone.tel}`" @click="onClick">
      <AppIcon name="phone" />{{ SALON.phone.display }}
    </a>
    <a
      v-else
      class="btn btn-call"
      :class="[variant, { 'btn-outline': closed }]"
      :href="`tel:${SALON.phone.tel}`"
      @click="onClick"
    >
      <AppIcon name="phone" />
      <span class="btn-call-label">{{ t('call.label') }}</span>
      <span class="btn-call-number">{{ SALON.phone.display }}</span>
    </a>
    <small v-if="closed" class="call-hint">
      <span class="dot" aria-hidden="true" />{{ closed.label || t('call.closedNow') }}<template v-if="closed.reopen"> · {{ closed.reopen }}</template>
    </small>

    <!-- <dialog> natif : passe au-dessus de tout (même la fenêtre des prestations), Échap ferme -->
    <dialog ref="dialog" class="call-dialog" aria-labelledby="call-dialog-title" @keydown.stop @click.self="dialog?.close()">
      <div class="call-dialog-body">
        <div class="call-dialog-icon"><AppIcon name="clock" /></div>
        <h3 id="call-dialog-title">{{ t('call.dialogTitle') }}</h3>
        <p v-if="closed?.label" class="call-dialog-label">{{ closed.label }}</p>
        <p v-if="closed?.reopen" class="call-dialog-reopen">{{ closed.reopen }}</p>
        <p>{{ t('call.dialogText') }}</p>
        <div class="call-dialog-actions">
          <button type="button" class="btn" @click="writeMessage"><AppIcon name="send" />{{ t('call.write') }}</button>
          <a class="btn btn-outline btn-call" :href="`tel:${SALON.phone.tel}`" @click="dialog?.close()">
            <AppIcon name="phone" />{{ t('call.anyway') }}
          </a>
        </div>
        <button type="button" class="call-dialog-close" :aria-label="t('services.close')" @click="dialog?.close()">
          <AppIcon name="close" />
        </button>
      </div>
    </dialog>
  </span>
</template>
