<script setup lang="ts">
import { ICONS, type IconName } from '~/utils/icons'

const props = defineProps<{ name: IconName }>()
const paths = computed(() => ICONS[props.name] ?? ICONS.sparkles)
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html : SVG statique défini dans utils/icons.ts -->
  <svg
    class="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="paths"
  />
</template>
