<script setup>
import { computed } from 'vue'
import { nodiMappa, archiInput } from '../data/mappa.js'

const props = defineProps({
  n:     { type: Number,  default: 8 },
  archi: { type: Array,   default: () => archiInput },          // coppie [a, b]
  letti: { type: Number,  default: null },                       // archi letti finora (null = tutti)
  riga:  { type: Number,  default: null },                       // cassetto da evidenziare
  nomi:  { type: Array,   default: () => nodiMappa.map(n => n.id) },
  input: { type: Boolean, default: false },                      // mostra l'input a sinistra
})

const quanti = computed(() => props.letti ?? props.archi.length)
const ultimo = computed(() => quanti.value - 1)
const arcoCorrente = computed(() => props.archi[ultimo.value] ?? null)

// costruisce adj esattamente come il programma C++:
// per ogni arco (a, b): adj[a].push_back(b) e adj[b].push_back(a)
const adj = computed(() => {
  const cassetti = Array.from({ length: props.n }, () => [])
  props.archi.slice(0, quanti.value).forEach(([a, b], k) => {
    cassetti[a].push({ v: b, k })   // k = quale arco l'ha aggiunto
    cassetti[b].push({ v: a, k })
  })
  return cassetti
})
</script>

<template>
  <div class="lista">
    <!-- l'input, riga per riga -->
    <div v-if="input" class="input">
      <div class="riga-input intestazione">{{ n }} {{ archi.length }}</div>
      <div
        v-for="([a, b], k) in archi" :key="k"
        class="riga-input"
        :class="{ letta: k < quanti, corrente: k === ultimo }"
      >{{ a }} {{ b }}</div>
      <div v-if="arcoCorrente" class="stato">
        a = {{ arcoCorrente[0] }}<br>b = {{ arcoCorrente[1] }}
      </div>
    </div>

    <!-- i cassetti -->
    <div class="cassetti">
      <div
        v-for="(vicini, i) in adj" :key="i"
        class="cassetto"
        :class="{
          evidenziato: riga === i,
          toccato: input && arcoCorrente && arcoCorrente.includes(i),
        }"
      >
        <div class="etichetta">
          <span class="indice">adj[{{ i }}]</span>
          <span class="nome">{{ nomi[i] }}</span>
        </div>
        <div class="contenuto">
          <span
            v-for="x in vicini" :key="x.k"
            class="vicino" :class="{ nuovo: input && x.k === ultimo }"
          >{{ x.v }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lista {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

/* --- Input --- */
.input {
  min-width: 5.5rem;
  padding: 0.8rem 1rem;
  border-radius: 0.7rem;
  background: var(--buzzi-scuro);
  color: #cfe7e0;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 0.85rem;
}
.riga-input {
  padding: 0 0.4rem;
  border-radius: 4px;
  opacity: 0.4;
  transition: all 0.3s;
}
.riga-input.intestazione {
  opacity: 1;
  color: var(--buzzi-tenue);
  margin-bottom: 0.3rem;
  padding-bottom: 0.2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}
.riga-input.letta    { opacity: 0.9; }
.riga-input.corrente { opacity: 1; background: var(--accento); color: white; }
.stato {
  margin-top: 0.7rem;
  font-size: 0.75rem;
  color:    white;
}

/* --- Cassetti --- */
.cassetti {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.cassetto {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  min-height: 2.3rem;
  padding: 0.25rem 0.6rem;
  border: 2px solid var(--buzzi-tenue);
  border-radius: 0.6rem;
  background: white;
  transition: border-color 0.3s, background 0.3s, box-shadow 0.3s;
}
.cassetto.toccato     { border-color: var(--buzzi); background: var(--buzzi-sfondo); }
.cassetto.evidenziato { border-color: var(--accento); box-shadow: 0 0 0 4px rgba(199, 91, 57, 0.2); }

.etichetta {
  width: 6.5rem;
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}
.indice {
  font-family: ui-monospace, Menlo, monospace;
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--buzzi-medio);
}
.nome {
  font-size: 0.65rem;
  opacity: 0.6;
  color: var(--buzzi-scuro);
}

.contenuto {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.vicino {
  width: 1.8rem;
  height: 1.8rem;
  display: grid;
  place-items: center;
  border-radius: 0.4rem;
  background: var(--buzzi);
  color: white;
  font-family: ui-monospace, Menlo, monospace;
  font-weight: 700;
  font-size: 0.85rem;
  animation: pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
}
.vicino.nuovo { background: var(--accento); }

@keyframes pop {
  from { opacity: 0; transform: scale(0.4); }
}
</style>