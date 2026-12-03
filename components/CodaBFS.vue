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
  altezzaGrafo: { type: String, default: '260px' },
})

// Esegue la BFS UNA volta e salva una "fotografia" dopo ogni passo
const passi = computed(() => {
  const adj = Array.from({ length: props.n }, () => [])
  for (const [a, b] of props.archi) {
    adj[a].push(b)
    adj[b].push(a)
  }

  const dist = Array(props.n).fill(-1)
  const coda = [props.partenza]
  dist[props.partenza] = 0
  let testa = 0

  const foto = [{ preso: null, nuovi: [], coda: [...coda], testa, dist: [...dist] }]

  while (testa < coda.length) {
    const u = coda[testa]
    testa++
    const nuovi = []
    for (const v of adj[u]) {
      if (dist[v] === -1) {
        dist[v] = dist[u] + 1
        coda.push(v)
        nuovi.push(v)
      }
    }
    foto.push({ preso: u, nuovi, coda: [...coda], testa, dist: [...dist] })
  }
  return foto
})

const k = computed(() => Math.min(props.passo, passi.value.length - 1))
const ora = computed(() => passi.value[k.value])
const finito = computed(() => ora.value.testa >= ora.value.coda.length)

const nome = i => props.nodi[i].id
const distanzePerNome = computed(() => {
  const d = {}
  ora.value.dist.forEach((x, i) => { if (x >= 0) d[nome(i)] = x })
  return d
})
const cerchi = computed(() => (ora.value.preso === null ? [] : [nome(ora.value.preso)]))
</script>

<template>
  <div class="bfs">
    <!-- ===== In alto: mappa + tabella ===== -->
    <div class="sopra">
      <Grafo
        :ingresso="false" numeri colora-ondate
        :distanze="distanzePerNome" :cerchi="cerchi"
        :altezza="altezzaGrafo"
      />

      <table class="tabella">
        <tr>
          <th>Passo</th>
          <th>Prendo</th>
          <th>Vicini nuovi</th>
          <th>Coda dopo il passo</th>
        </tr>
        <tr :class="{ attuale: k === 0 }">
          <td>inizio</td><td>—</td><td>—</td><td class="mono">{{ partenza }}</td>
        </tr>
        <tr v-for="j in k" :key="j" :class="{ attuale: j === k }">
          <td>{{ j }}</td>
          <td class="mono">{{ passi[j].preso }}</td>
          <td>{{ passi[j].nuovi.length ? passi[j].nuovi.join(', ') : 'nessuno' }}</td>
          <td class="mono">{{ passi[j].coda.join(' ') }}</td>
        </tr>
      </table>
    </div>

    <!-- ===== In basso: coda + dist ===== -->
    <div class="sotto">
      <div>
        <div class="titoletto">coda <code>vector&lt;int&gt;</code></div>
        <div class="riga-celle">
          <div v-for="i in n" :key="i" class="slot">
            <div class="indice">{{ i - 1 }}</div>
            <div
              v-if="ora.coda[i - 1] !== undefined"
              :key="'c' + ora.coda[i - 1]"
              class="cella"
              :class="[
                'o' + ora.dist[ora.coda[i - 1]],
                {
                  presa: ora.preso !== null && i - 1 === ora.testa - 1,
                  fatta: i - 1 < ora.testa - 1,
                  nuova: ora.nuovi.includes(ora.coda[i - 1]),
                },
              ]"
            >{{ ora.coda[i - 1] }}</div>
            <div v-else class="cella vuota"></div>
          </div>
        </div>
        <div class="riga-testa">
          <div class="testa" :style="{ '--pos': ora.testa }">▲ {{ finito ? 'fine!' : 'testa' }}</div>
        </div>
      </div>

      <div>
        <div class="titoletto">dist</div>
        <div class="riga-celle">
          <div v-for="(d, i) in ora.dist" :key="i" class="slot">
            <div class="indice">{{ i }}</div>
            <div
              :key="'d' + i + '_' + d"
              class="cella"
              :class="d >= 0 ? ['o' + d, { nuova: ora.nuovi.includes(i) }] : 'non-visto'"
            >{{ d }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* --- Disposizione --- */
.sopra {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1.5rem;
  align-items: start;
}
.sotto {
  display: flex;
  gap: 2.5rem;
  margin-top: 0.8rem;
}

/* --- Coda e dist --- */
.titoletto {
  margin-bottom: 0.2rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--buzzi-medio);
}
.titoletto code { font-size: 0.8rem; font-weight: 400; }

.riga-celle { display: flex; gap: 0.3rem; }
.slot {
  width: 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.indice {
  font-family: ui-monospace, Menlo, monospace;
  font-size: 0.65rem;
  opacity: 0.55;
}
.cella {
  width: 2.5rem;
  height: 2.5rem;
  display: grid;
  place-items: center;
  border: 2px solid var(--buzzi-tenue);
  border-radius: 0.5rem;
  background: white;
  color: var(--buzzi-scuro);
  font-family: ui-monospace, Menlo, monospace;
  font-size: 1.05rem;
  font-weight: 700;
  transition: opacity 0.4s, box-shadow 0.3s;
  animation: pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
}
.cella.vuota     { border-style: dashed; background: transparent; animation: none; }
.cella.non-visto { color: #9bb5ad; font-weight: 400; animation: none; }
.cella.fatta     { opacity: 0.4; }
.cella.nuova     { box-shadow: 0 0 0 3px var(--buzzi); }
.cella.presa     { box-shadow: 0 0 0 3px var(--accento); }

.cella.o0 { background: var(--buzzi); border-color: var(--buzzi); color: white; }
.cella.o1 { background: var(--ondata-1); }
.cella.o2 { background: var(--ondata-2); }
.cella.o3 { background: var(--ondata-3); }

.riga-testa { position: relative; height: 1.4rem; }
.testa {
  position: absolute;
  left: 0;
  width: 2.5rem;
  text-align: center;
  white-space: nowrap;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accento);
  transform: translateX(calc(var(--pos) * 2.8rem));   /* 2.5rem di casella + 0.3rem di spazio */
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* --- Tabella dei passi --- */
.tabella {
  border-collapse: separate;
  border-spacing: 0 3px;
  font-size: 0.85rem;
}
.tabella tr { background: transparent; }
.tabella th {
  padding: 0.4rem 0.5rem;
  border: none;
  background: var(--buzzi-medio);
  color: white;
  text-align: left;
  font-weight: 700;
}
.tabella th,
.tabella td {
  white-space: nowrap;
}
.tabella th:first-child { border-radius: 0.4rem 0 0 0.4rem; }
.tabella th:last-child  { border-radius: 0 0.4rem 0.4rem 0; }
.tabella td {
  padding: 0.35rem 0.5rem;
  border: none;
  background: white;
  color: var(--buzzi-scuro);
}
.tabella tr.attuale td {
  background: #fbe9e3;
  font-weight: 700;
}
.tabella tr { animation: riga 0.35s ease-out backwards; }
.mono {
  font-family: ui-monospace, Menlo, monospace;
  letter-spacing: 0.05em;
}

@keyframes pop  { from { opacity: 0; transform: scale(0.5); } }
@keyframes riga { from { opacity: 0; transform: translateX(-8px); } }
</style>