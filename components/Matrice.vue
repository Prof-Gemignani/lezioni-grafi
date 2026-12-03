<script setup>
import { computed } from 'vue'
import { nodiMappa, archiMappa } from '../data/mappa.js'

const props = defineProps({
  nodi:      { type: Array,   default: () => nodiMappa },
  archi:     { type: Array,   default: () => archiMappa },
  orientato: { type: Boolean, default: false },
  vuoto:     { type: String,  default: '0' },          // cosa scrivere se l'arco non c'è
  celle:     { type: Array,   default: () => [] },     // celle da evidenziare: [[riga, colonna], ...]
  riga:      { type: String,  default: null },          // riga da evidenziare
  diagonale: { type: Boolean, default: false },
  ingresso:  { type: Boolean, default: true },
})

const ids = computed(() => props.nodi.map(n => n.id))
const sigla = n => n.sigla ?? n.id.slice(0, 3)   // "Villaggio" → "Vil"

// costruisce la matrice: null = nessun arco, altrimenti 1 (o il peso)
const M = computed(() => {
  const indice = Object.fromEntries(ids.value.map((id, i) => [id, i]))
  const m = ids.value.map(() => ids.value.map(() => null))
  for (const [a, b, peso] of props.archi) {
    const i = indice[a]
    const j = indice[b]
    m[i][j] = peso ?? 1
    if (!props.orientato) m[j][i] = peso ?? 1   // non orientato: anche al contrario
  }
  return m
})

function classi(i, j) {
  return {
    pieno: M.value[i][j] !== null,
    'in-riga': props.riga === ids.value[i],
    'in-diagonale': props.diagonale && i === j,
    scelta: props.celle.some(([r, c]) => r === ids.value[i] && c === ids.value[j]),
  }
}
</script>

<template>
  <table class="matrice" :class="{ statica: !ingresso }">
    <tr>
      <th></th>
      <th v-for="n in nodi" :key="n.id">{{ sigla(n) }}</th>
    </tr>
    <tr v-for="(n, i) in nodi" :key="n.id">
      <th :class="{ 'in-riga': riga === n.id }">{{ sigla(n) }}</th>
      <td
        v-for="(m, j) in nodi" :key="m.id"
        :class="classi(i, j)"
        :style="{ '--k': i + j }"
      >{{ M[i][j] ?? vuoto }}</td>
    </tr>
  </table>
</template>

<style scoped>
.matrice {
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 0.8rem;
  margin: 0 auto;
}
.matrice tr { border: none; background: none; }
.matrice th {
  padding: 0 4px;
  border: none;
  background: none;
  font-weight: 600;
  text-align: center;
  color: #ffffff
}
.matrice td {
  width: 2.1rem;
  height: 2.1rem;
  padding: 0;
  border: none;
  border-radius: 6px;
  text-align: center;
  background: white;
  color: #9bb5ad;
  font-variant-numeric: tabular-nums;
  transition: background 0.3s, color 0.3s, box-shadow 0.3s, transform 0.3s;
  animation: cella 0.3s ease-out backwards;
  animation-delay: calc(var(--k) * 0.03s);
}
.statica td { animation: none; }

.matrice td.pieno        { background: var(--buzzi-sfondo); color: var(--buzzi); font-weight: 700; }
.matrice td.in-diagonale { background: #fbe9e3; color: var(--accento); }
.matrice td.in-riga      { box-shadow: inset 0 0 0 2px var(--accento); }
.matrice th.in-riga      { color: var(--accento); }
.matrice td.scelta       { background: var(--accento); color: white; transform: scale(1.12); }

/* variante compatta per matrici grandi */
.piccola { font-size: 0.68rem; }
.piccola td { width: 1.75rem; height: 1.75rem; }

@keyframes cella {
  from { opacity: 0; transform: scale(0.6); }
}
</style>