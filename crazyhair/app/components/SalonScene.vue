<script setup lang="ts">
// Illustration animée du salon : enseigne néon, coiffeuse blonde (ciseaux + sèche-cheveux), deux Shih Tzu, panneau suspendu
const props = withDefaults(defineProps<{ label?: string; sign?: string }>(), {
  label: 'Salon',
  sign: 'Bientôt !',
})

// L'enseigne fait ~230 px de large : police réduite pour les noms longs
const labelSize = computed(() => Math.min(26, Math.floor(230 / Math.max(props.label.length, 1))))

const clipId = useId()
const { t } = useI18n()

// Les deux Shih Tzu du salon, assis de face devant la desserte.
// Dessinés autour de (0,0) = milieu du bas (le sol), la queue part à droite.
const dogs = [
  {
    key: 'beige',
    transform: 'translate(270 228) scale(-.95 .95)', // retourné : queue vers l'extérieur (à gauche)
    coat: '#ecd3a4', dark: '#c9965a', white: '#fdf6e8', delay: '0s', bow: true,
  },
  {
    key: 'noir',
    transform: 'translate(323 228) scale(.95)', // presque tout noir : blanc seulement sur la face, le poitrail et les pattes
    coat: '#262b36', dark: '#14171f', white: '#f8fafc', delay: '.6s', bow: false, // sans nœud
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

      <!-- coiffeuse blonde : longs cheveux ondulés, t-shirt rose, tablier noir, ciseaux et sèche-cheveux -->
      <g class="hairdresser">
        <!-- cheveux blonds longs et ondulés, derrière la tête et les épaules (sans animation) -->
        <path d="M205 95C192 95 185 103 184 114Q180 122 183 128Q186 134 182 141Q178 148 182 155Q184 161 180 166Q186 170 191 166Q195 169 199 164L211 164Q215 169 219 166Q224 170 230 166Q226 161 228 155Q232 148 228 141Q224 134 227 128Q230 122 226 114C225 103 218 95 205 95Z" fill="#eec254" stroke="#c08f2a" stroke-width="1.1" />

        <!-- jambes et chaussures -->
        <rect x="192" y="194" width="11" height="31" rx="4" fill="#1f2937" />
        <rect x="207" y="194" width="11" height="31" rx="4" fill="#1f2937" />
        <ellipse cx="196" cy="226" rx="8" ry="3.5" fill="#f4d9c6" stroke="#b08968" stroke-width="1" />
        <ellipse cx="214" cy="226" rx="8" ry="3.5" fill="#f4d9c6" stroke="#b08968" stroke-width="1" />

        <!-- bras gauche levé avec le sèche-cheveux rose -->
        <path d="M188 154q-16 6-20-2q-3-8-5-14" fill="none" stroke="#f9d3b4" stroke-width="7" stroke-linecap="round" />
        <path d="M190 151q-8 2-10 9" fill="none" stroke="#f9a8d4" stroke-width="9" stroke-linecap="round" />
        <g>
          <rect x="157" y="132" width="7" height="14" rx="3" fill="#ec4899" />
          <rect x="136" y="122" width="28" height="13" rx="6.5" fill="#f472b6" stroke="#be185d" stroke-width="1.2" />
          <rect x="128" y="124" width="10" height="9" rx="2" fill="#be185d" />
          <circle cx="158" cy="128.5" r="3" fill="#fbcfe8" />
        </g>
        <circle cx="162" cy="139" r="4.6" fill="#f9d3b4" />
        <path class="air" d="M125 125h-12M125 128.5h-16M125 132h-12" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4" />

        <!-- corps : t-shirt rose et tablier noir avec les outils -->
        <path d="M184 151q21-9 42 0l-3 45h-36z" fill="#f9a8d4" />
        <path d="M192 152l3 9M218 152l-3 9" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round" />
        <path d="M191 161h28l4 39q-18 5-36 0z" fill="#1f2937" />
        <rect x="193" y="179" width="24" height="12" rx="3" fill="#374151" />
        <rect x="195" y="170" width="2.6" height="11" rx="1" fill="#facc15" />
        <rect x="199.5" y="172" width="2.6" height="9" rx="1" fill="#f472b6" />
        <path d="M205 169v12M207.5 169v12" stroke="#d1d5db" stroke-width="1.6" stroke-linecap="round" />
        <path d="M211 172h5v8h-5z" fill="#e5e7eb" /><path d="M211.8 172v-2M213.4 172v-2M215 172v-2" stroke="#e5e7eb" stroke-width="1" />
        <path d="M200 146q5 4 10 0" fill="none" stroke="#e0b252" stroke-width="1.2" /><circle cx="205" cy="148.6" r="1.4" fill="#e0b252" />

        <!-- cou et tête -->
        <rect x="201" y="136" width="8" height="12" rx="3" fill="#f2c4a2" />
        <ellipse cx="205" cy="125" rx="15" ry="15.5" fill="#f9d3b4" />
        <!-- frange en vague -->
        <path d="M189 120Q190 104 205 102Q219 102 222 116Q214 108 205 110Q197 111 189 120Z" fill="#eec254" stroke="#c08f2a" stroke-width="1" />
        <path d="M195.6 120.4q3-1.8 6 0M208.4 120.4q3-1.8 6 0" fill="none" stroke="#a16207" stroke-width="1.1" stroke-linecap="round" />
        <ellipse class="eye" cx="199" cy="126" rx="2.7" ry="3.4" fill="#1f2937" />
        <ellipse class="eye" cx="211" cy="126" rx="2.7" ry="3.4" fill="#1f2937" />
        <circle cx="199.9" cy="124.8" r=".9" fill="#fff" /><circle cx="211.9" cy="124.8" r=".9" fill="#fff" />
        <path d="M196 123.4l-1.4-1.2M214 123.4l1.4-1.2" stroke="#1f2937" stroke-width="1" stroke-linecap="round" />
        <ellipse cx="194.5" cy="132" rx="3" ry="2" fill="#fb7185" opacity=".55" />
        <ellipse cx="215.5" cy="132" rx="3" ry="2" fill="#fb7185" opacity=".55" />
        <path d="M201 133q4 4 8 0" fill="none" stroke="#9f1239" stroke-width="1.6" stroke-linecap="round" />

        <!-- bras droit levé avec les ciseaux qui coupent -->
        <path d="M225 154q16 5 18-4q1-8 2-14" fill="none" stroke="#f9d3b4" stroke-width="7" stroke-linecap="round" />
        <path d="M223 151q8 2 10 9" fill="none" stroke="#f9a8d4" stroke-width="9" stroke-linecap="round" />
        <g transform="translate(257 122) rotate(-30)" stroke="#475569" stroke-width="2.4" stroke-linecap="round" fill="none">
          <g class="snip-a" style="transform-origin: 0 0"><circle cx="-15" cy="-6" r="4" /><path d="M-11-4.4 18 3" /></g>
          <g class="snip-b" style="transform-origin: 0 0"><circle cx="-15" cy="6" r="4" /><path d="M-11 4.4 18-3" /></g>
          <circle r="1.6" fill="#475569" />
        </g>
        <circle cx="245" cy="131" r="4.6" fill="#f9d3b4" />
        <!-- longues mèches ondulées devant les épaules : dessinées en dernier pour passer devant les manches -->
        <path d="M190 116Q186 126 189 134Q192 142 187 150Q183 158 188 166Q193 160 193 152Q195 142 193 132Q192 122 194 114Z" fill="#eec254" stroke="#c08f2a" stroke-width="1" />
        <path d="M220 116Q224 126 221 134Q218 142 223 150Q227 158 222 166Q217 160 217 152Q215 142 217 132Q218 122 216 114Z" fill="#eec254" stroke="#c08f2a" stroke-width="1" />
        <path d="M197 105Q205 101 213 104M185 122Q183 132 185 142M225 122Q227 132 225 142" fill="none" stroke="#fbe7a1" stroke-width="1.3" stroke-linecap="round" />
      </g>

      <!-- desserte : flacons et pot de brosses -->
      <rect x="300" y="178" width="84" height="50" rx="6" fill="#fff" stroke="#d1d5db" stroke-width="2" />
      <rect x="300" y="178" width="84" height="8" rx="4" style="fill: var(--accent)" />
      <path d="M312 200h60M312 216h60" stroke="#d1d5db" stroke-width="2" />
      <rect x="312" y="160" width="12" height="18" rx="3" fill="#7dd3fc" /><rect x="315" y="154" width="6" height="6" rx="1" fill="#374151" /><path d="M321 155h5" stroke="#374151" stroke-width="2" stroke-linecap="round" />
      <rect x="330" y="163" width="11" height="15" rx="3" fill="#f9a8d4" /><rect x="333" y="158" width="5" height="5" rx="1" fill="#374151" />
      <path d="M352 168v-12M356 168v-9M360 168v-13" stroke="#374151" stroke-width="2" stroke-linecap="round" />
      <rect x="349" y="166" width="15" height="12" rx="2" style="fill: var(--accent)" />

      <!-- deux Shih Tzu assis de face : long pelage, oreilles tombantes, nœud rose sur la tête -->
      <g v-for="d in dogs" :key="d.key" :transform="d.transform" stroke="#000" stroke-opacity=".14" stroke-width="1">
        <!-- ombre au sol -->
        <ellipse cx="0" cy="0" rx="17" ry="2.2" fill="#000" opacity=".08" stroke="none" />
        <!-- queue en panache qui remue (derrière le corps) -->
        <path
          class="wag"
          :style="{ animationDelay: d.delay, transformOrigin: '10% 95%' }"
          d="M9-9q13-1 15-15q1-8-5-10q2 8-3 14q-4 5-9 5z"
          :fill="d.coat"
        />
        <!-- corps assis, pelage qui tombe jusqu'au sol en festons -->
        <path
          d="M-13 0q-3-10 0-20q3-8 13-8q10 0 13 8q3 10 0 20q-2.2 3-4.3 0q-2.2 3-4.3 0q-2.2 3-4.4 0q-2.2 3-4.3 0q-2.2 3-4.3 0q-2.2 3-4.4 0z"
          :fill="d.coat"
        />
        <!-- poitrail blanc -->
        <path d="M-7-26q7 4 14 0q1 10-3 18q-4 3-8 0q-4-8-3-18z" :fill="d.white" stroke="none" />
        <!-- pattes avant -->
        <path d="M0-9v8" stroke="#000" stroke-opacity=".2" />
        <ellipse cx="-5" cy="-1" rx="3.8" ry="2.3" :fill="d.white" />
        <ellipse cx="5" cy="-1" rx="3.8" ry="2.3" :fill="d.white" />
        <!-- tête qui penche un peu -->
        <g class="tilt" :style="{ animationDelay: d.delay, transformOrigin: '50% 95%' }">
          <circle cx="0" cy="-33" r="11.5" :fill="d.coat" />
          <!-- liste blanche du front au museau -->
          <path d="M-2.4-44.2q2.4-1 4.8 0l1.8 10h-8.4z" :fill="d.white" stroke="none" />
          <ellipse cx="0" cy="-27.6" rx="7.2" ry="5.4" :fill="d.white" />
          <!-- longues oreilles tombantes -->
          <ellipse cx="-11" cy="-29" rx="4.8" ry="10.8" transform="rotate(14 -11 -29)" :fill="d.dark" />
          <ellipse cx="11" cy="-29" rx="4.8" ry="10.8" transform="rotate(-14 11 -29)" :fill="d.dark" />
          <!-- yeux ronds avec reflet -->
          <circle cx="-4.6" cy="-34" r="3.1" fill="#fff" />
          <circle cx="4.6" cy="-34" r="3.1" fill="#fff" />
          <circle class="eye" cx="-4.6" cy="-34" r="2.2" fill="#1f2937" stroke="none" />
          <circle class="eye" cx="4.6" cy="-34" r="2.2" fill="#1f2937" stroke="none" />
          <circle cx="-3.9" cy="-34.8" r=".75" fill="#fff" stroke="none" />
          <circle cx="5.3" cy="-34.8" r=".75" fill="#fff" stroke="none" />
          <!-- truffe, bouche, petite langue -->
          <ellipse cx="0" cy="-29.4" rx="2.5" ry="1.8" fill="#111827" stroke="none" />
          <circle cx="-.7" cy="-30" r=".5" fill="#fff" opacity=".7" stroke="none" />
          <path d="M-1.3-25.9q1.3 3.6 2.6 0z" fill="#f472b6" stroke="none" />
          <path d="M-2.8-26.6q1.4 1.5 2.8 0q1.4 1.5 2.8 0" fill="none" stroke="#1f2937" stroke-opacity=".8" stroke-width=".9" stroke-linecap="round" />
          <!-- toupet, et nœud rose pour le beige -->
          <ellipse cx="0" cy="-44.6" rx="3.4" ry="2.6" :fill="d.dark" />
          <!-- liseré blanc : le nœud reste visible devant la bande rose de la desserte -->
          <g v-if="d.bow" style="fill: var(--accent)" stroke="#fff" stroke-opacity="1" stroke-width="1.1" stroke-linejoin="round" paint-order="stroke">
            <path d="M-5.6-48.4l4.4 2.8-4.4 2.8zM5.6-48.4l-4.4 2.8 4.4 2.8z" />
            <circle cx="0" cy="-45.6" r="1.8" />
          </g>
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
