<script setup>
import { computed } from 'vue'
import Grafo from './Grafo.vue'
import { nodiMappa } from '../data/mappa.js'

const props = defineProps({
  passo:        { type: Number, default: 0 },
  partenza:     { type: Number, default: 0 },
  archi:        { type: Array,  required: true },   // [nomeA, nomeB, peso]
  nodi:         { type: Array,  default: () => nodiMappa },
  altezzaGrafo: { type: String, default: '250px' },
})

const nome = i => props.nodi[i].id
const indice = computed(() => Object.fromEntries(props.nodi.map((x, i) => [x.id, i])))

// Esegue Dijkstra (la versione "solo vector" della slide del codice)
// e salva una fotografia dopo ogni passo
const passi = computed(() => {
  const N = props.nodi.length
  const adj = Array.from({ length: N }, () => [])
  const peso = Array.from({ length: N }, () => [])
  for (const [a, b, w] of props.archi) {
    const x = indice.value[a]
    const y = indice.value[b]
    adj[x].push(y); peso[x].push(w)
    adj[y].push(x); peso[y].push(w)
  }

  const D = Array(N).fill(-1)
  const fissato = Array(N).fill(false)
  D[props.partenza] = 0
  const foto = [{ u: null, righe: [], D: [...D], fissato: [...fissato], migliorati: [] }]

  for (let p = 0; p < N; p++) {
    // 1. cerco il non fissato più vicino
    let u = -1
    for (let i = 0; i < N; i++)
      if (!fissato[i] && D[i] !== -1 && (u === -1 || D[i] < D[u])) u = i
    if (u === -1) break
    fissato[u] = true

    // 2. aggiorno i vicini (rilassamento)
    const righe = []
    const migliorati = []
    for (let j = 0; j < adj[u].length; j++) {
      const v = adj[u][j]
      if (fissato[v]) continue          // un fissato non migliora mai: non lo raccontiamo
      const nuova = D[u] + peso[u][j]
      if (D[v] === -1) {
        righe.push(`${nome(v)} = ${nuova}`)
        D[v] = nuova
        migliorati.push(v)
      } else if (nuova < D[v]) {
        righe.push(`${nome(v)}: ${D[v]} → ${nuova}`)
        D[v] = nuova
        migliorati.push(v)
      } else {
        righe.push(`${nome(v)}: ${D[u]}+${peso[u][j]} = ${nuova}, non migliora`)
      }
    }
    foto.push({ u, righe, D: [...D], fissato: [...fissato], migliorati })
  }
  return foto
})

const k = computed(() => Math.min(props.passo, passi.value.length - 1))
const ora = computed(() => passi.value[k.value])

// --- dati per il grafo ---
const distanze = computed(() => {
  const d = {}
  ora.value.D.forEach((x, i) => { if (x >= 0) d[nome(i)] = x })
  return d
})
const provvisori = computed(() =>
  ora.value.D.map((x, i) => (x >= 0 && !ora.value.fissato[i] ? nome(i) : null)).filter(Boolean)
)
const fissati = computed(() =>
  ora.value.fissato.map((f, i) => (f ? nome(i) : null)).filter(Boolean)
)
const cerchi = computed(() => (ora.value.u === null ? [] : [nome(ora.value.u)]))
const archiAggiornati = computed(() =>
  ora.value.u === null ? [] : ora.value.migliorati.map(v => [nome(ora.value.u), nome(v)])
)

// --- i luoghi "in attesa": raggiunti ma non fissati, dal più vicino ---
const inAttesa = computed(() =>
  ora.value.D
    .map((d, i) => ({ i, d }))
    .filter(x => x.d >= 0 && !ora.value.fissato[x.i])
    .sort((a, b) => a.d - b.d || a.i - b.i)   // a parità, il numero più basso
)

function testoAggiornamenti(j) {
  const r = passi.value[j].righe
  if (r.length) return r.join(' · ')
  return j === passi.value.length - 1 ? 'fine' : '—'
}
</script>

<template>
  <div class="dijkstra">
    <!-- ===== In alto: mappa + tabella ===== -->
    <div class="sopra">
      <Grafo
        :ingresso="false"
        :archi="archi"
        :distanze="distanze"
        :provvisori="provvisori"
        :evidenzia="fissati"
        :cerchi="cerchi"
        :evidenzia-archi="archiAggiornati"
        :altezza="altezzaGrafo"
      />

      <table class="tabella">
        <tr>
          <th>Passo</th>
          <th>Fisso</th>
          <th>Aggiornamenti</th>
        </tr>
        <tr v-for="j in k" :key="j" :class="{ attuale: j === k }">
          <td>{{ j }}</td>
          <td class="fisso">{{ nome(passi[j].u) }} ({{ passi[j].D[passi[j].u] }})</td>
          <td class="aggiornamenti">{{ testoAggiornamenti(j) }}</td>
        </tr>
      </table>
    </div>

    <!-- ===== In basso: i luoghi in attesa ===== -->
    <div class="attesa">
      <span class="etichetta">in attesa ✏️</span>
      <TransitionGroup name="attesa">
        <span
          v-for="(x, pos) in inAttesa" :key="x.i"
          class="candidato" :class="{ prossimo: pos === 0 }"
        >{{ nome(x.i) }} <b>{{ x.d }}</b></span>
      </TransitionGroup>
      <span v-if="inAttesa.length === 0" class="vuoto">nessuno: tutti fissati 🔒</span>
    </div>
  </div>
</template>

<style scoped>
.sopra {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

/* --- Tabella dei passi --- */
.tabella {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 3px;
  font-size: 0.8rem;
}
.tabella tr { background: transparent; animation: riga 0.35s ease-out backwards; }
.tabella th {
  padding: 0.35rem 0.5rem;
  border: none;
  background: var(--buzzi-medio);
  color: white;
  text-align: left;
  white-space: nowrap;
}
.tabella th:first-child { border-radius: 0.4rem 0 0 0.4rem; }
.tabella th:last-child  { border-radius: 0 0.4rem 0.4rem 0; }
.tabella td {
  padding: 0.3rem 0.5rem;
  border: none;
  background: white;
  color: var(--buzzi-scuro);
}
.tabella td.fisso { white-space: nowrap; font-weight: 700; }
.tabella tr.attuale td { background: #fbe9e3; }

/* --- I luoghi in attesa --- */
.attesa {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.8rem;
  padding: 0.6rem 1rem;
  border-left: 5px solid var(--accento);
  border-radius: 0.7rem;
  background: white;
  box-shadow: 0 8px 20px rgba(0, 46, 35, 0.12);
  min-height: 3.2rem;
}
.etichetta {
  margin-right: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--buzzi);
  white-space: nowrap;
}
.candidato {
  padding: 0.25rem 0.6rem;
  border: 2px dashed var(--accento);
  border-radius: 0.5rem;
  background: white;
  color: var(--buzzi-scuro);
  font-size: 0.85rem;
  white-space: nowrap;
}
.candidato b { color: var(--accento); }
.candidato.prossimo {
  position: relative;
  border-style: solid;
  background: var(--accento);
  color: white;
}
.candidato.prossimo b { color: white; }
.candidato.prossimo::after {
  content: 'il più vicino';
  position: absolute;
  top: -1.1rem;
  left: 0;
  font-size: 0.6rem;
  font-weight: 700;
  color: var(--accento);
  white-space: nowrap;
}
.vuoto { font-size: 0.85rem; color: var(--buzzi-medio); }

/* animazioni della fila: entrano, escono e si RIORDINANO */
.attesa-enter-active,
.attesa-leave-active { transition: all 0.4s ease; }
.attesa-enter-from   { opacity: 0; transform: translateY(10px); }
.attesa-leave-to     { opacity: 0; transform: translateY(-14px); }
.attesa-move         { transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1); }

@keyframes riga { from { opacity: 0; transform: translateX(-8px); } }
</style>