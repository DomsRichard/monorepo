<script setup lang="ts">
import type { IconName } from '~/utils/icons'

const props = withDefaults(defineProps<{ tips: string[]; icon?: IconName }>(), { icon: 'sparkles' })

const index = ref(0)
const hidden = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  if (props.tips.length < 2) return
  timer = setInterval(() => {
    hidden.value = true
    setTimeout(() => {
      index.value = (index.value + 1) % props.tips.length
      hidden.value = false
    }, 350)
  }, 4500)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <p class="tip" aria-live="polite">
    <AppIcon :name="icon" />
    <span class="tip-text" :class="{ 'is-hidden': hidden }">{{ tips[index] }}</span>
  </p>
</template>
