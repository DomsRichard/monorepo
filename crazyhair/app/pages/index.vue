<script setup lang="ts">
import { SALON, directionsUrl } from '~/utils/salon'
import type { ServiceKey } from '~~/shared/services'

const { t } = useI18n()

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
  // Aperçu quand on partage le lien (WhatsApp, SMS, Facebook…) ; l'image est définie dans app.vue
  ogTitle: () => t('meta.title'),
  ogDescription: () => t('meta.description'),
})

// Fiche du salon pour Google (données structurées schema.org « HairSalon ») :
// nom, adresse, téléphone, image et horaires lus dans la base à chaque affichage.
const { locale } = useI18n()
const origin = useRequestURL().origin
const { data: hoursLd } = await useFetch('/api/structured-data', { key: 'structured-data' })
const [postalCode, ...locality] = SALON.address.city.split(' ')
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    // « < » échappé : le texte ne peut jamais fermer la balise <script> par accident
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'HairSalon',
      name: 'CrazyHair',
      description: t('meta.description'),
      url: `${origin}${locale.value === 'de' ? '/' : `/${locale.value}`}`,
      image: `${origin}/og-image.png`,
      telephone: SALON.phone.tel,
      inLanguage: locale.value === 'de' ? 'de-CH' : 'fr-CH',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SALON.address.street,
        postalCode,
        addressLocality: locality.join(' '),
        addressRegion: 'FR',
        addressCountry: 'CH',
      },
      hasMap: directionsUrl,
      ...(hoursLd.value?.openingHoursSpecification.length ? hoursLd.value : {}),
    }).replace(/</g, '\\u003c'),
  }],
}))

const tips = computed(() => ['t1', 't2', 't3', 't4'].map((key) => t(`tips.${key}`)))

const services = [
  { key: 'cut', icon: 'scissors' },
  { key: 'color', icon: 'palette' },
  { key: 'styling', icon: 'dryer' },
  { key: 'care', icon: 'heart' },
] as const

// Photos des prestations (gérées dans l'admin) ; si la base ne répond pas, les cartes s'affichent sans photo
const { data: photos } = await useFetch('/api/services', { key: 'services', default: () => ({}) as Record<string, ServicePhoto[]> })
type ServicePhoto = { id: number; kind: string; caption: string; isCover: boolean; width: number; height: number }
const photosOf = (key: ServiceKey) => photos.value?.[key] ?? []
const coverOf = (key: ServiceKey) => photosOf(key).find((p) => p.isCover) ?? photosOf(key)[0] ?? null
const workCountOf = (key: ServiceKey) => photosOf(key).filter((p) => p.kind === 'work').length

// Prestation ouverte dans la fenêtre
const openService = ref<ServiceKey | null>(null)
// « Écrire un message » depuis la fenêtre d'une prestation : on la ferme pour montrer le formulaire
watch(useState('contact-request', () => 0), () => (openService.value = null))
const openIcon = computed(() => services.find((s) => s.key === openService.value)?.icon ?? 'scissors')
</script>

<template>
  <SiteHeader name="CrazyHair" icon="scissors" />

  <main class="wrap">
    <section class="hero">
      <div>
        <p class="eyebrow">{{ t('hero.eyebrow') }}</p>
        <h1>
          {{ t('hero.titleStart') }} <span class="accent">{{ t('hero.titleAccent') }}</span>{{ t('hero.titleEnd') }}
        </h1>
        <p class="lead">{{ t('hero.lead') }}</p>
        <div class="hero-actions">
          <CallButton />
        </div>
        <!-- :key = la langue : les astuces repartent de la première quand on change de langue -->
        <TipRotator :key="tips[0]" icon="scissors" :tips="tips" />
      </div>
      <div class="scene-wrap">
        <SalonScene label="CrazyHair" :sign="t('scene.sign')" />
      </div>
    </section>

    <h2 class="section-title">{{ t('services.title') }}</h2>
    <section class="service-grid" :aria-label="t('services.title')">
      <ServiceCard
        v-for="s in services" :key="s.key" :service="s.key" :icon="s.icon"
        :cover="coverOf(s.key)" :work-count="workCountOf(s.key)" @open="openService = s.key"
      />
    </section>
    <ServiceModal
      :service="openService" :icon="openIcon" :photos="openService ? photosOf(openService) : []"
      @close="openService = null"
    />

    <h2 class="section-title">{{ t('info.title') }}</h2>
    <section class="cards" :aria-label="t('info.title')">
      <OpeningHoursCard />
      <FeatureCard icon="pin" :heading="t('info.address')">
        <span class="card-lines">{{ SALON.name }}<br>{{ SALON.address.street }}<br>{{ SALON.address.city }}</span>
        <a class="card-link" :href="directionsUrl" target="_blank" rel="noopener">
          <AppIcon name="route" />{{ t('info.route') }}
        </a>
      </FeatureCard>
      <FeatureCard icon="phone" :heading="t('info.booking')">
        <span class="card-lines">{{ t('info.bookingText') }}</span>
        <a class="card-link" :href="`tel:${SALON.phone.tel}`"><AppIcon name="phone" />{{ SALON.phone.display }}</a>
      </FeatureCard>
    </section>
    <SalonMap />

    <h2 id="contact" class="section-title">{{ t('contact.title') }}</h2>
    <ContactForm />
  </main>

  <SiteFooter name="CrazyHair" :tagline="t('footer.tagline')" />
</template>
