<script setup lang="ts">
// Choix d'une heure en 24 h (06:00 → 22:00, par quart d'heure).
// Remplace <input type="time">, qui affiche AM/PM selon la langue du système.
const model = defineModel<string>({ required: true })
defineProps<{ label?: string }>()

const STEPS = Array.from({ length: (22 - 6) * 4 + 1 }, (_, i) => {
  const minutes = 6 * 60 + i * 15
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
})

// Une heure déjà en base hors de la liste (ex. 08:10) reste proposée
const options = computed(() =>
  model.value && !STEPS.includes(model.value) ? [...STEPS, model.value].sort() : STEPS,
)
</script>

<template>
  <select v-model="model" class="time-select" :aria-label="label">
    <option v-for="o in options" :key="o" :value="o">{{ o }}</option>
  </select>
</template>
