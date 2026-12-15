<script setup lang="ts">
import type { IconName } from '~/utils/icons'

defineProps<{ icon: IconName; heading: string }>()
</script>

<template>
  <article class="card">
    <div class="card-icon"><AppIcon :name="icon" /></div>
    <h3>{{ heading }}</h3>
    <!-- <div> et non <p> : le contenu peut contenir des blocs (la fenêtre <dialog> du bouton Appeler),
         interdits dans un <p> : le navigateur casserait la page (« hydration mismatch ») -->
    <div class="card-body"><slot /></div>
  </article>
</template>
