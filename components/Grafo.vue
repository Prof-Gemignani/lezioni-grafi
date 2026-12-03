<script setup>
import { computed } from 'vue'
import { nodiMappa, archiMappa } from '../data/mappa.js'

const props = defineProps({
  // --- il grafo da disegnare (se non lo passi: la mappa) ---
  nodi:           { type: Array,   default: () => nodiMappa },
  archi:          { type: Array,   default: () => archiMappa },  // [a, b] oppure [a, b, peso]
  orientato:      { type: Boolean, default: false },
  forma:          { type: String,  default: 'box' },             // 'box' oppure 'cerchio'
  viewBox:        { type: String,  default: '0 0 1240 600' },
  altezza:        { type: String,  default: null },              // es. '180px'
  ingresso:       { type: Boolean, default: true },
  numeri:        { type: Boolean, default: false },   // mostra il numero di ogni nodo
  // --- evidenziazioni ---
  evidenzia:      { type: Array,   default: () => [] },
  cerchi:         { type: Array,   default: () => [] },
  percorso:       { type: Array,   default: () => [] },
  evidenziaArchi: { type: Array,   default: () => [] },
  colorePercorso: { type: String,  default: 'var(--buzzi)' },
  freccia:        { type: Object,  default: null },
  sasso:          { type: String,  default: null },   // nodo da cui partono le onde
  distanze:       { type: Object,  default: null },   // es. { Villaggio: 0, Foresta: 1 }
  coloraOndate:   { type: Boolean, default: false },   // colora i nodi in base alla distanza
  esploratore:    { type: String,  default: null },   // nodo su cui si trova l'omino
  provvisori:     { type: Array,   default: () => [] },   // nodi con distanza ancora "a matita"
})

const L = 192   // larghezza dei nodi rettangolari
const A = 72    // altezza dei nodi rettangolari
const R = 46    // raggio dei nodi tondi

// id unici per questo grafo (ogni grafo ha i suoi marker)
const uid = Math.random().toString(36).slice(2, 8)
const idPuntaArco = 'punta-arco-' + uid
const idPuntaFreccia = 'punta-freccia-' + uid
const idTaglio = 'taglio-' + uid

// i 4 numeri del viewBox: x, y, larghezza, altezza
const vb = computed(() => props.viewBox.split(/[\s,]+/).map(Number))

const pos = computed(() => Object.fromEntries(props.nodi.map(n => [n.id, n])))

// distanza dal centro di un nodo al suo bordo, nella direzione (ux, uy)
function bordo(ux, uy) {
  if (props.forma === 'cerchio') return R
  const bx = ux === 0 ? Infinity : (L / 2) / Math.abs(ux)
  const by = uy === 0 ? Infinity : (A / 2) / Math.abs(uy)
  return Math.min(bx, by)
}

// geometria di un arco: parte e arriva sul bordo dei nodi
function geometria([a, b, peso]) {
  const p = pos.value[a]
  const q = pos.value[b]
  const lung = Math.hypot(q.x - p.x, q.y - p.y)
  const ux = (q.x - p.x) / lung
  const uy = (q.y - p.y) / lung
  const d = bordo(ux, uy)
  const fine = props.orientato ? d + 6 : d   // un po' di spazio per la punta
  return {
    a, b, peso,
    x1: p.x + ux * d,    y1: p.y + uy * d,
    x2: q.x - ux * fine, y2: q.y - uy * fine,
    mx: (p.x + q.x) / 2, my: (p.y + q.y) / 2,   // punto medio (per il peso)
  }
}

const archiDisegnati = computed(() => props.archi.map(geometria))
const archiPesati = computed(() => archiDisegnati.value.filter(e => e.peso != null))

const archiAccesi = computed(() => {
  const singoli = props.evidenziaArchi.map(e => ({ ...geometria(e), ordine: 0 }))
  const dalPercorso = props.percorso.slice(1).map((b, i) => ({
    ...geometria([props.percorso[i], b]),
    ordine: i,
  }))
  return [...singoli, ...dalPercorso]
})

const nodiAccesi = computed(() => [...props.evidenzia, ...props.percorso])

const geoFreccia = computed(() => {
  const f = props.freccia
  if (!f) return null
  const suArco = Array.isArray(f.verso)
  const tx = suArco ? (pos.value[f.verso[0]].x + pos.value[f.verso[1]].x) / 2 : pos.value[f.verso].x
  const ty = suArco ? (pos.value[f.verso[0]].y + pos.value[f.verso[1]].y) / 2 : pos.value[f.verso].y
  const sx = tx + (f.dx ?? 0)
  const sy = ty + (f.dy ?? 120)
  const lung = Math.hypot(sx - tx, sy - ty)
  const ux = (sx - tx) / lung
  const uy = (sy - ty) / lung
  const margine = suArco ? 12 : bordo(ux, uy) + 12
  return {
    x1: sx, y1: sy,
    x2: tx + ux * margine, y2: ty + uy * margine,
    tx: sx + ux * 30, ty: sy + uy * 30,
    testo: f.testo,
  }
})
// distanza 1 → 'ondata-1', 2 → 'ondata-2', 3 o più → 'ondata-3'
function classeOndata(id) {
  if (!props.coloraOndate || !props.distanze) return null
  const d = props.distanze[id]
  return d > 0 ? 'ondata-' + Math.min(d, 3) : null
}
</script>

<template>
  <svg
    :viewBox="viewBox"
    class="grafo"
    :class="{ statico: !ingresso, orientato }"
    :style="altezza ? { height: altezza } : null"
  >
    <defs>
      <marker :id="idPuntaFreccia" viewBox="0 0 10 10" refX="8" refY="5"
              markerUnits="userSpaceOnUse" markerWidth="22" markerHeight="22" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" class="punta-freccia" />
      </marker>
      <marker :id="idPuntaArco" viewBox="0 0 10 10" refX="9" refY="5"
              markerUnits="userSpaceOnUse" markerWidth="28" markerHeight="28" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" class="punta-arco" />
      </marker>
      <clipPath :id="idTaglio">
        <rect :x="vb[0]" :y="vb[1]" :width="vb[2]" :height="vb[3]" />
      </clipPath>
    </defs>
        <!-- 0. le onde del sasso nello stagno -->
    <g v-if="sasso" :clip-path="'url(#' + idTaglio + ')'">
      <circle
        v-for="k in 3" :key="k"
        :cx="pos[sasso].x" :cy="pos[sasso].y" r="60"
        class="onda" :style="{ '--k': k }"
      />
    </g>

    <!-- 1. archi -->
    <line
      v-for="(e, i) in archiDisegnati" :key="e.a + e.b"
      :x1="e.x1" :y1="e.y1" :x2="e.x2" :y2="e.y2"
      pathLength="1" class="arco" :style="{ '--i': i }"
      :marker-end="orientato ? 'url(#' + idPuntaArco + ')' : null"
    />

    <!-- 2. archi accesi -->
    <line
      v-for="(e, i) in archiAccesi" :key="'acceso-' + e.a + e.b"
      :x1="e.x1" :y1="e.y1" :x2="e.x2" :y2="e.y2"
      pathLength="1" class="arco-acceso"
      :style="{ '--i': e.ordine, stroke: colorePercorso }"
      :marker-end="orientato ? 'url(#' + idPuntaArco + ')' : null"
    />

    <!-- 3. pesi -->
    <g v-for="(e, i) in archiPesati" :key="'peso-' + e.a + e.b"
       class="peso" :style="{ '--i': i }">
      <rect :x="e.mx - 28" :y="e.my - 22" width="56" height="44" rx="12" />
      <text :x="e.mx" :y="e.my">{{ e.peso }}</text>
    </g>

        <!-- 4. nodi -->
    <g
      v-for="(n, i) in nodi" :key="n.id"
      class="nodo"
      :class="[n.tipo, { acceso: nodiAccesi.includes(n.id) }, classeOndata(n.id)]"
      :style="{ '--i': i }"
    >
      <circle v-if="forma === 'cerchio'" :cx="n.x" :cy="n.y" :r="R" />
      <rect v-else :x="n.x - L / 2" :y="n.y - A / 2" :width="L" :height="A" rx="14" />
      <text :x="n.x" :y="n.y">{{ n.id }}</text>

      <!-- bollino con il numero del nodo -->
      <g v-if="numeri" class="numero">
        <circle :cx="n.x - L / 2" :cy="n.y - A / 2" r="24" />
        <text :x="n.x - L / 2" :y="n.y - A / 2">{{ i }}</text>
      </g>

            <!-- bollino con la distanza -->
      <g
        v-if="distanze && distanze[n.id] != null"
        :key="'d-' + n.id + '-' + distanze[n.id]"
        class="distanza"
        :class="{ provvisoria: provvisori.includes(n.id) }"
      >
        <circle :cx="n.x + L / 2" :cy="n.y - A / 2" r="26" />
        <text :x="n.x + L / 2" :y="n.y - A / 2">{{ distanze[n.id] }}</text>
      </g>
    </g>

    <!-- 5. cerchi intorno ai nodi -->
    <ellipse
      v-for="id in cerchi" :key="'cerchio-' + id"
      :cx="pos[id].x" :cy="pos[id].y"
      :rx="forma === 'cerchio' ? R + 22 : 128"
      :ry="forma === 'cerchio' ? R + 22 : 62"
      pathLength="1" class="cerchio"
    />

    <!-- 6. freccia con etichetta -->
    <g v-if="geoFreccia" :key="geoFreccia.testo" class="freccia">
      <line :x1="geoFreccia.x1" :y1="geoFreccia.y1"
            :x2="geoFreccia.x2" :y2="geoFreccia.y2"
            marker-end="'url(#' + idPuntaFreccia + ')'" />
      <text :x="geoFreccia.tx" :y="geoFreccia.ty">{{ geoFreccia.testo }}</text>
    </g>
      <!-- 7. l'esploratore -->
    <g
      v-if="esploratore"
      class="esploratore"
      :style="{ transform: `translate(${pos[esploratore].x}px, ${pos[esploratore].y - 75}px)` }"
    >
      <text>🚶</text>
    </g>
  </svg>
</template>

<style scoped>
.grafo {
  display: block;
  width: 100%;
  height: auto;
  max-height: 360px;
  overflow: visible;
}

/* --- Comparsa iniziale --- */
.arco {
  stroke: var(--buzzi-tenue);
  stroke-width: 3;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: disegna 0.5s ease-out forwards;
  animation-delay: calc(0.8s + var(--i) * 0.12s);
}
.orientato .arco {
  stroke: var(--buzzi);
  stroke-width: 4;
  stroke-dasharray: none;
  stroke-dashoffset: 0;
  opacity: 0;
  animation: appare 0.4s ease-out forwards;
  animation-delay: calc(0.8s + var(--i) * 0.12s);
}
.nodo {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: calc(var(--i) * 0.08s);
}
.peso {
  opacity: 0;
  animation: appare 0.4s ease-out forwards;
  animation-delay: calc(1.3s + var(--i) * 0.12s);
}
.statico .nodo,
.statico .peso { animation: none; opacity: 1; }
.statico .arco { animation: none; stroke-dashoffset: 0; opacity: 1; }

@keyframes disegna { to { stroke-dashoffset: 0; } }
@keyframes appare  { to { opacity: 1; } }
@keyframes pop {
  from { opacity: 0; transform: scale(0.6); }
  to   { opacity: 1; transform: scale(1); }
}

/* --- Nodi --- */
.nodo rect,
.nodo circle {
  fill: white;
  stroke: var(--buzzi);
  stroke-width: 2;
  filter: drop-shadow(0 4px 8px rgba(0, 77, 58, 0.12));
  transition: fill 0.4s, stroke-width 0.4s;
}
.nodo text {
  fill: var(--buzzi-medio);
  font-size: 30px;
  font-weight: 600;
  text-anchor: middle;
  dominant-baseline: central;
}
.acceso rect,   .acceso circle   { fill: var(--buzzi-sfondo); stroke-width: 4; }
.partenza rect, .partenza circle { fill: var(--buzzi); stroke: var(--buzzi-medio); }
.partenza text { fill: white; }
.arrivo rect,   .arrivo circle   { fill: var(--accento); stroke: #8f3a22; }
.arrivo text   { fill: white; }

/* --- Pesi --- */
.peso rect {
  fill: white;
  stroke: var(--buzzi-tenue);
  stroke-width: 2;
}
.peso text {
  fill: var(--buzzi-scuro);
  font-size: 28px;
  font-weight: 700;
  text-anchor: middle;
  dominant-baseline: central;
}

/* --- Evidenziazioni --- */
.arco-acceso {
  stroke-width: 9;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: disegna 0.45s ease-out forwards;
  animation-delay: calc(var(--i) * 0.35s);
}
.cerchio {
  fill: none;
  stroke: var(--accento);
  stroke-width: 4;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: disegna 0.7s ease-out forwards;
}
.freccia { animation: entra 0.5s ease-out both; }
.freccia line { stroke: var(--accento); stroke-width: 4; }
.freccia text {
  fill: var(--accento);
  font-size: 32px;
  font-weight: 700;
  text-anchor: middle;
  dominant-baseline: central;
}
.punta-freccia { fill: var(--accento); }
.punta-arco    { fill: var(--buzzi); }

@keyframes entra {
  from { opacity: 0; transform: translateY(15px); }
  to   { opacity: 1; transform: none; }
}
/* --- Numeri dei nodi --- */
.numero {
  transform-box: fill-box;
  transform-origin: center;
  animation: pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  animation-delay: calc(var(--i) * 0.12s);
}
.numero circle { fill: var(--buzzi-scuro); stroke: white; stroke-width: 3; }
.numero text {
  fill: white;
  font-size: 26px;
  font-weight: 700;
  text-anchor: middle;
  dominant-baseline: central;
}
/* --- Onde del sasso --- */
.onda {
  fill: none;
  stroke: var(--buzzi);
  stroke-width: 3;
  vector-effect: non-scaling-stroke;   /* la linea resta sottile anche ingrandita */
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: onda 3s ease-out infinite;
  animation-delay: calc(var(--k) * 1s);
}
@keyframes onda {
  from { transform: scale(1);  opacity: 0.5; }
  to   { transform: scale(10); opacity: 0; }
}

/* --- Bollino della distanza --- */
.distanza {
  transform-box: fill-box;
  transform-origin: center;
  animation: pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  animation-delay: 0.3s;
}
.distanza circle { fill: var(--accento); stroke: white; stroke-width: 3; }
.distanza text {
  fill: white;
  font-size: 26px;
  font-weight: 700;
  text-anchor: middle;
  dominant-baseline: central;
}
/* --- Colori delle ondate --- */
.ondata-1 rect { fill: var(--ondata-1); }
.ondata-2 rect { fill: var(--ondata-2); }
.ondata-3 rect { fill: var(--ondata-3); }
.ondata-1 text,
.ondata-2 text,
.ondata-3 text { fill: var(--buzzi-scuro); }

/* --- L'esploratore --- */
.esploratore {
  transition: transform 0.9s cubic-bezier(0.45, 0, 0.25, 1);
}
.esploratore text {
  font-size: 56px;
  text-anchor: middle;
  dominant-baseline: central;
}
/* --- Distanza provvisoria: "a matita" --- */
.distanza.provvisoria circle {
  fill: white;
  stroke: var(--accento);
  stroke-width: 3;
  stroke-dasharray: 6 4;
}
.distanza.provvisoria text { fill: var(--accento); }
</style>