<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'

const props = defineProps({
  minuti: { type: Number, default: 10 },
})

const restanti = ref(props.minuti * 60)   // secondi rimasti
const attivo = ref(false)
let id = null

// un clic avvia, un altro mette in pausa; a tempo scaduto riparte da capo
function avviaOPausa() {
  if (attivo.value) {
    clearInterval(id)
    attivo.value = false
    return
  }
  if (restanti.value === 0) restanti.value = props.minuti * 60
  attivo.value = true
  id = setInterval(() => {
    restanti.value--
    if (restanti.value <= 0) {
      restanti.value = 0
      clearInterval(id)
      attivo.value = false
    }
  }, 1000)
}

// 125 secondi → "2:05"
const testo = computed(() => {
  const m = Math.floor(restanti.value / 60)
  const s = restanti.value % 60
  return `${m}:${String(s).padStart(2, '0')}`
})

onBeforeUnmount(() => clearInterval(id))
</script>

<template>
  <button
    class="timer"
    :class="{ attivo, ultimo: restanti <= 60, finito: restanti === 0 }"
    @click="avviaOPausa"
  >
    <span class="icona">{{ attivo ? '❚❚' : '▶' }}</span>
    {{ testo }}
  </button>
</template>

<style scoped>
.timer {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.4rem 1.1rem;
  border-radius: 999px;
  background: var(--buzzi);
  color: white;
  font-size: 1.4rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 6px 16px rgba(0, 77, 58, 0.25);
  cursor: pointer;
  transition: background 0.3s;
}
.icona {
  font-size: 0.8rem;
  opacity: 0.8;
}
.timer:not(.attivo) { opacity: 0.85; }
.timer.ultimo { background: var(--accento); }          /* ultimo minuto */
.timer.finito { animation: lampeggia 0.8s ease-in-out infinite; }

@keyframes lampeggia {
  50% { transform: scale(1.08); }
}
</style>