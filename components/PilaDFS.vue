<script setup>
import { computed } from 'vue'
import Grafo from './Grafo.vue'
import { nodiMappa, archiInput } from '../data/mappa.js'

const props = defineProps({
  passo:        { type: Number, default: 0 },
  partenza:     { type: Number, default: 0 },
  n:            { type: Number, default: 8 },
  archi:        { type: Array,  default: () => archiInput },
  nodi:         { type: Array,  default: () => nodiMappa },
  altezzaGrafo: { type: String, default: '270px' },
})

// Esegue la DFS (con la pila) e salva una "fotografia" dopo ogni passo
const passi = computed(() => {
  const adj = Array.from({ length: props.n }, () => [])
  for (const [a, b] of props.archi) {
    adj[a].push(b)
    adj[b].push(a)
  }

  const visto = Array(props.n).fill(false)
  const padre = Array(props.n).fill(-1)   // chi l'ha messo in pila
  const pila = [props.partenza]
  visto[props.partenza] = true
  const ordine = []

  const foto = [{ preso: null, nuovi: [], pila: [...pila], ordine: [], padre: [...padre] }]

  while (pila.length > 0) {
    const u = pila.pop()          // in C++: pila.back() + pila.pop_back()
    ordine.push(u)
    const nuovi = []
    for (const v of adj[u]) {
      if (!visto[v]) {
        visto[v] = true
        padre[v] = u
        pila.push(v)
        nuovi.push(v)
      }
    }
    foto.push({ preso: u, vicini: [...adj[u]], nuovi, pila: [...pila], ordine: [...ordine], padre: [...padre] })  }
  return foto
})

const k = computed(() => Math.min(props.passo, passi.value.length - 1))
const ora = computed(() => passi.value[k.value])
const nome = i => props.nodi[i].id

// --- dati per il grafo ---
const visitati = computed(() => ora.value.ordine.map(nome))
const cerchi = computed(() => (ora.value.preso === null ? [] : [nome(ora.value.preso)]))
// bollino = posizione nell'ordine di visita (1, 2, 3, ...)
const ordinePerNome = computed(() => {
  const d = {}
  ora.value.ordine.forEach((x, i) => { d[nome(x)] = i + 1 })
  return d
})
// archi del "tuffo": per ogni nodo visitato, l'arco da chi l'ha messo in pila
const archiTuffo = computed(() =>
  ora.value.ordine
    .filter(x => ora.value.padre[x] >= 0)
    .map(x => [nome(ora.value.padre[x]), nome(x)])
)

// --- la frase che racconta il passo ---
const racconto = computed(() => {
  const o = ora.value
  if (o.preso === null) return 'All\'inizio la pila contiene solo il punto di partenza.'
  let s = `Prendo ${o.preso} (${nome(o.preso)}) dalla cima. adj[${o.preso}] = ${o.vicini.join(' ')} → `
  s += o.nuovi.length
    ? `metto in pila ${o.nuovi.join(', ')}: il prossimo sarà ${o.nuovi[o.nuovi.length - 1]}.`
    : 'nessun vicino nuovo.'
  if (o.pila.length === 0) s += ' Pila vuota: visita finita!'
  return s
})
</script>

<template>
  <div class="dfs">
    <!-- ===== Sinistra: mappa, ordine di visita, racconto ===== -->
    <div>
      <Grafo
        :ingresso="false" numeri
        :distanze="ordinePerNome"
        :evidenzia="visitati"
        :evidenzia-archi="archiTuffo"
        colore-percorso="var(--accento)"
        :cerchi="cerchi"
        :altezza="altezzaGrafo"
      />

      <div class="pannello">
        <div class="ordine">
          <span class="etichetta">ordine di visita</span>
          <TransitionGroup name="chip">
            <span
              v-for="x in ora.ordine" :key="x"
              class="chip" :class="{ ultima: x === ora.preso }"
            >{{ x }}</span>
          </TransitionGroup>
        </div>

        <div :key="k" class="racconto">{{ racconto }}</div>
      </div>
    </div>

    <!-- ===== Destra: la pila di piatti ===== -->
    <div class="colonna-pila">
      <div class="titoletto">pila <code>vector&lt;int&gt;</code></div>
      <TransitionGroup name="piatto" tag="div" class="pila">
        <div
          v-for="(x, i) in ora.pila" :key="x"
          class="piatto"
          :class="{ cima: i === ora.pila.length - 1, nuovo: ora.nuovi.includes(x) }"
        >
          {{ x }} <span class="nome">{{ nome(x) }}</span>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<style scoped>
.dfs {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 2rem;
  align-items: start;
}

/* --- Ordine di visita --- */
/* --- Box bianco sotto la mappa --- */
.pannello {
  margin-top: 0.8rem;
  padding: 0.7rem 1rem;
  border-left: 5px solid var(--accento);
  border-radius: 0.7rem;
  background: white;
  box-shadow: 0 8px 20px rgba(0, 46, 35, 0.15);
}
.ordine {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 2.2rem;
}
.etichetta {
  margin-right: 0.4rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--buzzi);
}
.chip {
  width: 2rem;
  height: 2rem;
  display: inline-grid;
  place-items: center;
  border: 2px solid var(--buzzi-tenue);
  border-radius: 0.4rem;
  background: white;
  color: var(--buzzi-scuro);
  font-family: ui-monospace, Menlo, monospace;
  font-weight: 700;
}
.chip.ultima { background: var(--accento); border-color: var(--accento); color: white; }
.chip-enter-active { transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); }
.chip-enter-from   { opacity: 0; transform: scale(0.4); }

/* --- Racconto --- */
.racconto {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--buzzi-sfondo);
  font-size: 0.9rem;
  line-height: 1.4;
  color: var(--buzzi-scuro);
  animation: appare-racconto 0.4s ease-out;
}
@keyframes appare-racconto {
  from { opacity: 0; transform: translateY(6px); }
}

/* --- La pila --- */
.colonna-pila {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.titoletto {
  margin-bottom: 0.4rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--buzzi-medio);
}
.titoletto code { font-size: 0.8rem; font-weight: 400; }

.pila {
  display: flex;
  flex-direction: column-reverse;   /* l'elemento 0 sta in FONDO */
  gap: 0.35rem;
  width: 10rem;
  min-height: 13rem;
  padding: 0.5rem;
  border: 3px solid var(--buzzi-tenue);
  border-top: none;                 /* contenitore aperto in alto */
  border-radius: 0 0 0.9rem 0.9rem;
  background: rgba(255, 255, 255, 0.5);
}
.piatto {
  position: relative;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 2px solid var(--buzzi);
  border-radius: 0.6rem;
  background: white;
  color: var(--buzzi-scuro);
  font-family: ui-monospace, Menlo, monospace;
  font-size: 1.1rem;
  font-weight: 700;
}
.piatto .nome {
  font-family: inherit;
  font-size: 0.65rem;
  font-weight: 400;
  opacity: 0.6;
}
.piatto.nuovo { box-shadow: 0 0 0 3px var(--buzzi-tenue); }
.piatto.cima {
  background: #fbe9e3;
  border-color: var(--accento);
}
.piatto.cima::after {
  content: '← cima';
  position: absolute;
  right: -4.2rem;
  font-family: sans-serif;
  font-size: 0.7rem;
  color: var(--accento);
}

/* animazioni della pila: entra cadendo dall'alto, esce volando via */
.piatto-enter-active { transition: all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); }
.piatto-leave-active { transition: all 0.35s ease-in; }
.piatto-enter-from   { opacity: 0; transform: translateY(-50px); }
.piatto-leave-to     { opacity: 0; transform: translateY(-50px) rotate(-8deg); }
.piatto-move         { transition: transform 0.4s; }
</style>