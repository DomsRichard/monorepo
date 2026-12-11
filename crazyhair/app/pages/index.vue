<script setup lang="ts">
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

const infos = [
  { key: 'hours', icon: 'clock' },
  { key: 'address', icon: 'pin' },
  { key: 'booking', icon: 'phone' },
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
      <FeatureCard v-for="i in infos" :key="i.key" :icon="i.icon" :heading="t(`info.${i.key}`)">
        {{ t('info.soon') }}
      </FeatureCard>
    </section>

    <h2 id="contact" class="section-title">{{ t('contact.title') }}</h2>
    <ContactForm />
  </main>

  <SiteFooter name="CrazyHair" :tagline="t('footer.tagline')" />
</template>
