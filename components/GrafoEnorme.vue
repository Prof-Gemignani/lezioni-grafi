<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

// ===== Parametri che puoi passare dalla slide =====
const props = defineProps({
  avvia:  { type: Boolean, default: false },   // quando diventa true, parte l'animazione
  totale: { type: Number,  default: 100000 },  // quanti nodi disegnare
  durata: { type: Number,  default: 6000 },    // durata dell'animazione in millisecondi
})

// dimensioni della "lavagna"
const LARG = 900
const ALT = 320

const tela = ref(null)   // riferimento al <canvas>
const luoghi = ref(0)    // il numero mostrato nel contatore
let ctx = null           // il "pennello" con cui disegniamo
let idAnimazione = null

// numeri casuali: uniforme tra a e b, e "a campana" (gaussiana)
const casuale = (a, b) => a + Math.random() * (b - a)
const gauss = () =>
  Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())

function ferma() {
  if (idAnimazione) cancelAnimationFrame(idAnimazione)
  idAnimazione = null
}

function azzera() {
  ferma()
  luoghi.value = 0
  if (ctx) ctx.clearRect(0, 0, LARG, ALT)
}

function parti() {
  azzera()

  // 45 "comunità" sparse sulla lavagna (gruppi di amici)
  const gruppi = Array.from({ length: 45 }, () => ({
    x: casuale(30, LARG - 30),
    y: casuale(25, ALT - 25),
    r: casuale(8, 40),
    membri: [],
  }))
  const tutti = []
  const inizio = performance.now()

  // questa funzione viene chiamata circa 60 volte al secondo
  function passo(ora) {
    const t = Math.min((ora - inizio) / props.durata, 1)   // da 0 a 1
    const obiettivo = Math.floor(t * t * props.totale)     // t*t → prima lento, poi esplode

    const vicini = new Path2D()   // archi dentro la stessa comunità
    const lontani = new Path2D()  // archi tra comunità diverse
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)'

    while (tutti.length < obiettivo) {
      // nuovo nodo, vicino al centro di una comunità a caso
      const g = gruppi[Math.floor(Math.random() * gruppi.length)]
      const p = { x: g.x + gauss() * g.r, y: g.y + gauss() * g.r * 0.7 }

      // lo collego a un amico: di solito nella sua comunità, a volte lontano
      const amicoLontano = Math.random() < 0.03
      const candidati = amicoLontano ? tutti : g.membri
      if (candidati.length > 0) {
        const a = candidati[Math.floor(Math.random() * candidati.length)]
        const traccia = amicoLontano ? lontani : vicini
        traccia.moveTo(p.x, p.y)
        traccia.lineTo(a.x, a.y)
      }

      ctx.fillRect(p.x, p.y, 1.2, 1.2)   // il nodo è un puntino
      g.membri.push(p)
      tutti.push(p)
    }

    ctx.lineWidth = 0.4
    ctx.strokeStyle = 'rgba(178, 216, 207, 0.10)'  // verde tenue, molto trasparente
    ctx.stroke(vicini)
    ctx.strokeStyle = 'rgba(199, 91, 57, 0.30)'    // arancio accento
    ctx.stroke(lontani)

    luoghi.value = tutti.length
    if (t < 1) idAnimazione = requestAnimationFrame(passo)
  }

  idAnimazione = requestAnimationFrame(passo)
}

onMounted(() => {
  ctx = tela.value.getContext('2d')
  ctx.scale(2, 2)   // disegno a doppia risoluzione: nitido sugli schermi Retina
  if (props.avvia) parti()
})

// quando "avvia" cambia: se diventa true parte, se torna false si azzera
watch(() => props.avvia, (si) => (si ? parti() : azzera()))

onBeforeUnmount(ferma)
</script>

<template>
  <div class="riquadro">
    <canvas ref="tela" :width="LARG * 2" :height="ALT * 2" />
    <div class="contatore">
      <span class="numero">{{ luoghi.toLocaleString('it-IT') }}</span>
      <span class="etichetta">luoghi</span>
    </div>
  </div>
</template>

<style scoped>
.riquadro {
  position: relative;
  margin-top: 1rem;
  border-radius: 1rem;
  overflow: hidden;
  background: radial-gradient(circle at 50% 40%, var(--buzzi-medio), var(--buzzi-scuro) 75%);
  box-shadow: 0 12px 30px rgba(0, 46, 35, 0.35);
}
canvas {
  display: block;
  width: 100%;
  height: auto;
}
.contatore {
  position: absolute;
  top: 0.8rem;
  left: 1.2rem;
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  color: white;
  background-color: rgba(0, 0, 0, 0.8);
}
.numero {
  font-size: 2rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.etichetta {
  font-size: 0.8rem;
  opacity: 0.7;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
</style>