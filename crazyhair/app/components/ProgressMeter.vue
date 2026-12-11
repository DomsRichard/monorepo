<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; label?: string }>(), { label: 'Avancement' })

const clamped = computed(() => Math.max(0, Math.min(100, props.value)))
// La barre part de 0 et se remplit une fois la page affichée (animation CSS)
const width = ref(0)
onMounted(() => requestAnimationFrame(() => (width.value = clamped.value)))
</script>

<template>
  <div class="progress">
    <div class="progress-head"><span>{{ label }}</span><span>{{ clamped }} %</span></div>
    <div
      class="progress-track"
      role="progressbar"
      :aria-label="label"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="clamped"
    >
      <div class="progress-fill" :style="{ width: width + '%' }" />
    </div>
  </div>
</template>
