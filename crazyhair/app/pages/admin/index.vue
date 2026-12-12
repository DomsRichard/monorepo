<script setup lang="ts">
definePageMeta({ middleware: 'admin' })

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { user, clear } = useUserSession()

useSeoMeta({ title: () => `${t('admin.messages.title')} · CrazyHair`, robots: 'noindex, nofollow' })

const { data: messages, refresh, error } = await useFetch('/api/admin/messages', { default: () => [] })

type Filter = 'open' | 'handled' | 'all'
const filter = ref<Filter>('open')
const counts = computed(() => ({
  open: messages.value.filter((m) => !m.handledAt).length,
  handled: messages.value.filter((m) => m.handledAt).length,
  all: messages.value.length,
}))
const shown = computed(() =>
  messages.value.filter((m) => (filter.value === 'all' ? true : filter.value === 'open' ? !m.handledAt : !!m.handledAt)),
)

const dateFmt = computed(
  () => new Intl.DateTimeFormat(locale.value === 'fr' ? 'fr-CH' : 'de-CH', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Zurich',
  }),
)
const fmt = (d: string | Date) => dateFmt.value.format(new Date(d))

// Le champ « contact » contient un e-mail ou un numéro : on en fait un lien cliquable
function contactLink(contact: string) {
  return contact.includes('@') ? `mailto:${contact}` : `tel:${contact.replace(/[^\d+]/g, '')}`
}

const busy = ref<number | null>(null)
const actionError = ref(false)

async function act(id: number, run: () => Promise<unknown>) {
  busy.value = id
  actionError.value = false
  try {
    await run()
    await refresh()
  } catch {
    actionError.value = true
  } finally {
    busy.value = null
  }
}

const setHandled = (id: number, handled: boolean) =>
  act(id, () => $fetch(`/api/admin/messages/${id}`, { method: 'PATCH', body: { handled } }))

function remove(id: number, name: string) {
  if (!confirm(t('admin.messages.confirmDelete', { name }))) return
  act(id, () => $fetch(`/api/admin/messages/${id}`, { method: 'DELETE' }))
}

async function logout() {
  await $fetch('/api/admin/logout', { method: 'POST' })
  await clear()
  // Retour à la page d'accueil du site, dans la langue en cours
  await navigateTo(localePath('/'))
}

// Session expirée pendant que la page est ouverte : retour à la connexion
watch(error, (e) => {
  if (e?.statusCode === 401) navigateTo(localePath('/admin/login'))
})
</script>

<template>
  <SiteHeader name="CrazyHair" icon="scissors" />

  <main class="wrap admin">
    <div class="admin-bar">
      <h1>{{ t('admin.messages.title') }}</h1>
      <span class="admin-user">{{ user?.username }}</span>
      <button class="btn btn-outline small" type="button" @click="logout">{{ t('admin.logout') }}</button>
    </div>

    <div class="admin-tabs" role="tablist">
      <button
        v-for="f in (['open', 'handled', 'all'] as const)"
        :key="f"
        type="button"
        role="tab"
        :aria-selected="filter === f"
        :class="{ active: filter === f }"
        @click="filter = f"
      >
        {{ t(`admin.filter.${f}`) }} <span class="count">{{ counts[f] }}</span>
      </button>
      <button class="admin-refresh" type="button" :title="t('admin.refresh')" @click="refresh()">↻</button>
    </div>

    <p v-if="error && error.statusCode !== 401" class="form-status ko" role="alert">{{ t('admin.loadError') }}</p>
    <p v-if="actionError" class="form-status ko" role="alert">{{ t('admin.actionError') }}</p>
    <p v-if="!error && !shown.length" class="admin-empty">{{ t(`admin.empty.${filter}`) }}</p>

    <ul class="admin-list">
      <li v-for="m in shown" :key="m.id" class="card admin-msg" :class="{ handled: m.handledAt }">
        <header>
          <strong>{{ m.name }}</strong>
          <a :href="contactLink(m.contact)">{{ m.contact }}</a>
          <time :datetime="String(m.createdAt)">{{ fmt(m.createdAt) }}</time>
        </header>
        <p class="admin-text">{{ m.message }}</p>
        <footer>
          <span v-if="m.handledAt" class="admin-handled">✓ {{ t('admin.messages.handledOn', { date: fmt(m.handledAt) }) }}</span>
          <span class="spacer" />
          <button
            class="btn small"
            :class="{ 'btn-outline': m.handledAt }"
            type="button"
            :disabled="busy === m.id"
            @click="setHandled(m.id, !m.handledAt)"
          >
            {{ m.handledAt ? t('admin.messages.markOpen') : t('admin.messages.markHandled') }}
          </button>
          <button class="btn btn-danger small" type="button" :disabled="busy === m.id" @click="remove(m.id, m.name)">
            {{ t('admin.messages.delete') }}
          </button>
        </footer>
      </li>
    </ul>
  </main>
</template>
