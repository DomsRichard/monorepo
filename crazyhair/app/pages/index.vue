<script setup lang="ts">
import { SALON, directionsUrl } from '~/utils/salon'

const { t } = useI18n()

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
})

const tips = computed(() => ['t1', 't2', 't3', 't4'].map((key) => t(`tips.${key}`)))

const services = [
  { key: 'cut', icon: 'scissors' },
  { key: 'color', icon: 'palette' },
  { key: 'styling', icon: 'dryer' },
  { key: 'care', icon: 'heart' },
] as const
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
        <ProgressMeter :value="35" :label="t('hero.progress')" />
        <!-- :key = la langue : les astuces repartent de la première quand on change de langue -->
        <TipRotator :key="tips[0]" icon="scissors" :tips="tips" />
      </div>
      <div class="scene-wrap">
        <SalonScene label="CrazyHair" :sign="t('scene.sign')" />
      </div>
    </section>

    <h2 class="section-title">{{ t('services.title') }}</h2>
    <section class="cards" :aria-label="t('services.title')">
      <FeatureCard v-for="s in services" :key="s.key" :icon="s.icon" :heading="t(`services.${s.key}.title`)">
        {{ t(`services.${s.key}.text`) }}
      </FeatureCard>
    </section>

    <h2 class="section-title">{{ t('info.title') }}</h2>
    <section class="cards" :aria-label="t('info.title')">
      <FeatureCard icon="clock" :heading="t('info.hours')">{{ t('info.soon') }}</FeatureCard>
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
