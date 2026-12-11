<script setup lang="ts">
import type { IconName } from '~/utils/icons'

defineProps<{ icon: IconName; heading: string }>()
</script>

<template>
  <article class="card">
    <div class="card-icon"><AppIcon :name="icon" /></div>
    <h3>{{ heading }}</h3>
    <p><slot /></p>
  </article>
</template>
