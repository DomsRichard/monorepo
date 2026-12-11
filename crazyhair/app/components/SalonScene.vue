<script setup lang="ts">
// Illustration animée du salon : enseigne néon, mascotte aux cheveux fous, ciseaux, panneau suspendu
const props = withDefaults(defineProps<{ label?: string; sign?: string }>(), {
  label: 'Salon',
  sign: 'Bientôt !',
})

// L'enseigne fait ~230 px de large : police réduite pour les noms longs
const labelSize = computed(() => Math.min(26, Math.floor(230 / Math.max(props.label.length, 1))))

const clipId = useId()
const { t } = useI18n()

// Les deux Shih Tzu du salon (dessinés de profil, tournés vers la droite)
const dogs = [
  {
    key: 'beige',
    transform: 'translate(250 194) scale(.95)', // côte à côte à droite du fauteuil, ils se regardent
    coat: '#f3dfb8', ears: '#dcb985', muzzle: '#fbf1dc', tail: '#e8cc98',
    saddle: null, eyePatch: null, delay: '0s',
  },
  {
    key: 'noir-blanc',
    transform: 'translate(352 194) scale(-.95 .95)', // retourné : regarde le beige
    coat: '#f8fafc', ears: '#1f2937', muzzle: '#ffffff', tail: '#1f2937',
    saddle: '#1f2937', eyePatch: '#1f2937', delay: '.6s',
  },
]
</script>

<template>
  <svg
    class="scene"
    viewBox="0 0 400 280"
    role="img"
    :aria-label="t('scene.aria', { label, sign })"
  >
    <defs>
      <clipPath :id="clipId"><rect width="400" height="280" rx="24" /></clipPath>
    </defs>
    <g :clip-path="`url(#${clipId})`">
      <!-- mur + sol uni -->
      <rect width="400" height="280" style="fill: var(--accent-soft)" />
      <rect y="228" width="400" height="52" fill="#000" opacity=".04" />
      <path d="M0 228h400" stroke="#000" stroke-opacity=".08" stroke-width="2" />

      <!-- enseigne néon -->
      <g class="neon" font-weight="900" font-family="system-ui, sans-serif" text-anchor="middle">
        <text x="96" y="58" :font-size="labelSize" fill="none" stroke-width="7" opacity=".25" style="stroke: var(--accent)">{{ label }}</text>
        <text x="96" y="58" :font-size="labelSize" style="fill: var(--accent)">{{ label }}</text>
      </g>

      <!-- étagère avec flacons -->
      <rect x="24" y="104" width="112" height="6" rx="3" fill="#9a6b4f" />
      <rect x="34" y="78" width="14" height="26" rx="4" fill="#a855f7" /><rect x="38" y="72" width="6" height="7" rx="2" fill="#374151" />
      <rect x="56" y="84" width="16" height="20" rx="5" fill="#22c55e" /><rect x="60" y="79" width="8" height="6" rx="2" fill="#374151" />
      <rect x="80" y="74" width="12" height="30" rx="4" style="fill: var(--hazard)" /><rect x="83" y="68" width="6" height="7" rx="2" fill="#374151" />
      <rect x="100" y="86" width="26" height="18" rx="6" fill="#fff" stroke="#374151" stroke-width="2" />

      <!-- plante -->
      <path d="M48 196c-14-10-18-26-10-34 6 10 12 20 10 34zM56 196c4-18 16-28 26-26-4 12-14 22-26 26zM52 194c-2-20 2-34 8-40 4 12 0 28-8 40z" fill="#16a34a" />
      <path d="M36 194h36l-5 34H41z" fill="#c2410c" /><rect x="33" y="190" width="42" height="8" rx="3" fill="#9a3412" />

      <!-- miroir -->
      <ellipse cx="205" cy="118" rx="54" ry="68" fill="#fff" stroke-width="8" style="stroke: var(--accent)" />
      <ellipse cx="205" cy="118" rx="46" ry="60" fill="#e0f2fe" opacity=".7" />
      <path d="M176 86l22-22M180 104l34-34" stroke="#fff" stroke-width="6" stroke-linecap="round" />

      <!-- fauteuil -->
      <rect x="172" y="146" width="66" height="60" rx="14" fill="#374151" />
      <rect x="160" y="198" width="90" height="14" rx="6" fill="#1f2937" />
      <rect x="200" y="212" width="10" height="14" fill="#6b7280" />
      <ellipse cx="205" cy="228" rx="32" ry="5" fill="#4b5563" />

      <!-- mascotte : cheveux fous -->
      <g class="hair">
        <circle cx="181" cy="148" r="12" fill="#a855f7" /><circle cx="229" cy="148" r="12" fill="#22d3ee" />
        <circle cx="191" cy="134" r="13" style="fill: var(--hazard)" /><circle cx="219" cy="134" r="13" fill="#22c55e" />
        <circle cx="205" cy="128" r="14" fill="#f97316" />
        <path d="M205 116c-4-12 4-18 10-14M188 124c-10-6-10-16-2-18M224 124c10-6 12-16 4-19" fill="none" stroke-width="4" stroke-linecap="round" style="stroke: var(--accent)" />
      </g>
      <circle cx="205" cy="170" r="30" style="fill: var(--accent)" />
      <circle class="eye" cx="196" cy="166" r="4.5" fill="#1f2937" /><circle class="eye" cx="214" cy="166" r="4.5" fill="#1f2937" />
      <circle cx="189" cy="177" r="4" fill="#fb7185" opacity=".6" /><circle cx="221" cy="177" r="4" fill="#fb7185" opacity=".6" />
      <path d="M198 178q7 7 14 0" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round" />

      <!-- cape de coiffeur -->
      <path d="M184 190h42l22 26h-86z" fill="#fff" stroke="#e5e7eb" stroke-width="2" />
      <path d="M176 206h58" stroke-width="3" stroke-dasharray="6 5" style="stroke: var(--accent)" />

      <!-- mèches qui tombent -->
      <g fill="none" stroke-width="3" stroke-linecap="round">
        <path class="fall" d="M246 140q4 4 0 8" stroke="#a855f7" />
        <path class="fall d2" d="M240 146q4 4 0 8" stroke="#22d3ee" />
        <path class="fall d3" d="M252 150q4 4 0 8" stroke="#f97316" />
      </g>

      <!-- ciseaux -->
      <g stroke="#374151" stroke-width="4" stroke-linecap="round" fill="none">
        <g class="snip-a" style="transform-origin: 266px 122px"><circle cx="292" cy="106" r="7" /><path d="M286 110 246 136" /></g>
        <g class="snip-b" style="transform-origin: 266px 122px"><circle cx="292" cy="138" r="7" /><path d="M286 134 246 108" /></g>
        <circle cx="266" cy="122" r="2.5" fill="#374151" />
      </g>

      <!-- desserte avec sèche-cheveux -->
      <rect x="300" y="178" width="84" height="50" rx="6" fill="#fff" stroke="#d1d5db" stroke-width="2" />
      <rect x="300" y="178" width="84" height="8" rx="4" style="fill: var(--accent)" />
      <path d="M312 200h60M312 216h60" stroke="#d1d5db" stroke-width="2" />
      <circle cx="336" cy="164" r="12" fill="#374151" /><circle cx="336" cy="164" r="4" fill="#9ca3af" />
      <rect x="346" y="158" width="26" height="12" rx="3" fill="#374151" />
      <rect x="330" y="172" width="8" height="8" rx="2" fill="#374151" />
      <path class="air" d="M378 160h12M378 164h16M378 168h12" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4" />

      <!-- deux Shih Tzu, pelage long jusqu'au sol, nœud rose sur la tête -->
      <g v-for="d in dogs" :key="d.key" :transform="d.transform" stroke="#000" stroke-opacity=".12" stroke-width="1">
        <!-- queue en panache qui remue -->
        <path class="wag" :style="{ animationDelay: d.delay }" d="M9 15q-9-9 0-15q8 3 3 14z" :fill="d.tail" />
        <!-- corps, frange du pelage en festons -->
        <path
          d="M6 17q0-9 12-9h14q10 0 10 9v13q-3 5-6 0q-3 5-6 0q-3 5-6 0q-3 5-6 0q-3 5-6 0q-3 5-6 0z"
          :fill="d.coat"
        />
        <path v-if="d.saddle" d="M15 8.6h15q6 0 8.5 6h-26q0-6 2.5-6z" :fill="d.saddle" stroke="none" />
        <!-- tête qui penche un peu -->
        <g class="tilt" :style="{ animationDelay: d.delay }">
          <ellipse cx="35" cy="16" rx="4" ry="8.5" :fill="d.ears" />
          <circle cx="43" cy="10" r="9" :fill="d.coat" />
          <ellipse v-if="d.eyePatch" cx="43.5" cy="8" rx="3.4" ry="3" :fill="d.eyePatch" stroke="none" />
          <ellipse cx="47" cy="13.5" rx="5" ry="4" :fill="d.muzzle" />
          <ellipse cx="48.5" cy="16" rx="3.4" ry="7" :fill="d.ears" />
          <circle class="eye" cx="43.5" cy="8" r="1.6" fill="#1f2937" stroke="none" />
          <circle cx="44" cy="7.4" r=".5" fill="#fff" stroke="none" />
          <circle class="eye" cx="48.4" cy="8.2" r="1.3" fill="#1f2937" stroke="none" />
          <circle cx="51.6" cy="12.2" r="1.7" fill="#1f2937" stroke="none" />
          <path d="M49 15.5q1.5 1.3 3 0" fill="none" stroke="#1f2937" stroke-opacity=".7" />
          <!-- petit nœud rose -->
          <path d="M38.5-1.5l4 2.5-4 2.5zM47.5-1.5l-4 2.5 4 2.5z" style="fill: var(--accent)" stroke="none" />
          <circle cx="43" cy="1" r="1.6" style="fill: var(--accent)" stroke="none" />
        </g>
      </g>

      <!-- panneau suspendu -->
      <circle cx="342" cy="50" r="3" fill="#374151" />
      <g class="hang" style="transform-origin: 342px 50px">
        <path d="M342 50 310 92M342 50 374 92" stroke="#374151" stroke-width="2" />
        <rect x="296" y="90" width="92" height="34" rx="8" fill="#fff" stroke="#1f2937" stroke-width="3" />
        <text x="342" y="113" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2937" font-family="system-ui, sans-serif">{{ sign }}</text>
      </g>
    </g>
  </svg>
</template>
