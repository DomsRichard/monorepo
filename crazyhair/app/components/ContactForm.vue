<script setup lang="ts">
import { contactSchema, type ContactInput } from '~~/shared/schemas/contact'

type Field = 'name' | 'contact' | 'message'

const { t, locale } = useI18n()
const localePath = useLocalePath()

const form = reactive<ContactInput>({ name: '', contact: '', message: '', website: '' })
// On garde les clés d'erreur (errors.*) : la traduction suit la langue choisie, même après coup
const errorKeys = ref<Partial<Record<Field, string>>>({})
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
// Formulaire replié par défaut : la plupart des clients appellent plutôt
const open = ref(false)

// « Écrire un message » depuis la fenêtre « salon fermé » du bouton Appeler :
// on déplie le formulaire, on y défile et on place le curseur dans le premier champ
const contactRequest = useState('contact-request', () => 0)
watch(contactRequest, async () => {
  open.value = true
  await nextTick()
  const formEl = document.getElementById('contact-form')
  formEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  formEl?.querySelector<HTMLInputElement>('input:not([tabindex="-1"])')?.focus({ preventScroll: true })
})

async function submit() {
  // 1. Vérification côté navigateur (mêmes règles que l'API)
  const parsed = contactSchema.safeParse(form)
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors
    errorKeys.value = { name: fieldErrors.name?.[0], contact: fieldErrors.contact?.[0], message: fieldErrors.message?.[0] }
    return
  }
  errorKeys.value = {}

  // 2. Envoi à l'API, qui enregistre dans PostgreSQL via Prisma
  status.value = 'sending'
  try {
    // La langue de la page est transmise pour que le salon sache dans quelle langue répondre
    await $fetch('/api/messages', { method: 'POST', body: { ...parsed.data, locale: locale.value } })
    status.value = 'sent'
    Object.assign(form, { name: '', contact: '', message: '', website: '' })
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <section class="contact" :class="{ open }" aria-labelledby="contact">
    <div class="contact-intro">
      <h3>{{ t('contact.heading') }}</h3>
      <p>{{ t('contact.intro') }}</p>
      <button
        class="btn btn-outline contact-toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="contact-form"
        @click="open = !open"
      >
        <AppIcon :name="open ? 'close' : 'send'" />
        {{ open ? t('contact.close') : t('contact.open') }}
      </button>
    </div>

    <form v-show="open" id="contact-form" class="form" novalidate @submit.prevent="submit">
      <div class="form-row">
        <label class="field">
          {{ t('contact.name') }}
          <input v-model="form.name" name="name" autocomplete="name" maxlength="100" :aria-invalid="!!errorKeys.name">
          <span v-if="errorKeys.name" class="field-error">{{ t(errorKeys.name) }}</span>
        </label>
        <label class="field">
          {{ t('contact.contact') }}
          <input v-model="form.contact" name="contact" autocomplete="email" maxlength="150" :aria-invalid="!!errorKeys.contact">
          <span v-if="errorKeys.contact" class="field-error">{{ t(errorKeys.contact) }}</span>
        </label>
      </div>

      <label class="field">
        {{ t('contact.message') }}
        <textarea v-model="form.message" name="message" maxlength="2000" :aria-invalid="!!errorKeys.message" />
        <span v-if="errorKeys.message" class="field-error">{{ t(errorKeys.message) }}</span>
      </label>

      <!-- Champ piège anti-robots, invisible pour les humains -->
      <label class="honeypot" aria-hidden="true">
        {{ t('contact.honeypot') }}
        <input v-model="form.website" name="website" tabindex="-1" autocomplete="off">
      </label>

      <button class="btn" type="submit" :disabled="status === 'sending'">
        <AppIcon name="send" />
        {{ status === 'sending' ? t('contact.sending') : t('contact.send') }}
      </button>

      <p class="form-privacy">
        {{ t('privacy.notice') }}
        <NuxtLink :to="localePath('privacy')">{{ t('privacy.link') }}</NuxtLink>.
      </p>

      <p v-if="status === 'sent'" class="form-status ok" role="status">{{ t('contact.sent') }}</p>
      <p v-else-if="status === 'error'" class="form-status ko" role="alert">{{ t('contact.error') }}</p>
    </form>
  </section>
</template>
