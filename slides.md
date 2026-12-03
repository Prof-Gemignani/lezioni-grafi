---
theme: nord
title: I Grafi
layout: left
class: copertina

transition: slide-left
---

# I Grafi
## Nodi, archi e algoritmi in C++
<div class="absolute bottom-8 left-14 right-14">
  <img src="/logo-buzzi.png" class="h-20 mb-6 rounded-xl bg-white p-2" />
  <div class='text-s'>Prof. Matteo Gemignani - Preparazione all Olimpiadi di Informatica - 04/12/2026</div>
  <div class="text-xs opacity-60 mt-2">
    © 2026 Matteo Gemignani. Materiale a uso esclusivamente didattico.
    Vietata la riproduzione o la diffusione per altri scopi senza autorizzazione dell'autore.
    <br>Slide realizzate con il supporto di Claude (Anthropic), assistente di intelligenza artificiale. Contenuti verificati dall'autore.
  </div>
</div>
---
transition: slide-left
class: centrata
---

# Come sono nate queste slide

<Definizione titolo="Trasparenza" class="max-w-180">

Queste slide sono state progettate e scritte da **Matteo Gemignani** con il supporto di **Claude** (Anthropic), un assistente basato sull'intelligenza artificiale.

- l'**IA** ha aiutato a scrivere il codice di slide, animazioni e componenti
- l'**autore** ha deciso contenuti, struttura e percorso della lezione, e ha **verificato** ogni definizione, esempio e soluzione

</Definizione>

<div class="mt-6 text-sm opacity-70">
Strumenti: Slidev · Vue · C++
</div>
---
class: centrata
transition: fade
---
<div class="microfono">
  <svg viewBox="0 0 24 24" width="48" height="48" fill="white">
    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
  </svg>
</div>

<div class="onde">
  <span></span><span></span><span></span><span></span><span></span>
</div>

<div class="stato">In ascolto…</div>

<div v-click class="fumetto">
  <span class="parola" style="--i:0">Ehi </span>
  <span class="parola" style="--i:1">Google, </span>
  <span class="parola" style="--i:2">portami </span>
  <span class="parola" style="--i:3">al </span>
  <span class="parola chiave" style="--i:4">castello!</span>
</div>
<div v-click class="risposta">
  <span class="parola" style="--i:0">Certo! </span>
  <span class="parola" style="--i:1">Calcolo </span>
  <span class="parola" style="--i:2">il </span>
  <span class="parola" style="--i:3">percorso </span>
  <span class="parola" style="--i:4">più </span>
  <span class="parola chiave" style="--i:5">Breve!</span>
</div>

<style>
/* --- Microfono che pulsa --- */
.microfono {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: var(--buzzi);
  display: grid;
  place-items: center;
  position: relative;
  animation: battito 1.6s ease-in-out infinite;
}

/* due anelli che si allargano e svaniscono */
.microfono::before,
.microfono::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid var(--buzzi);
  animation: anello 1.6s ease-out infinite;
}
.microfono::after { animation-delay: 0.8s; }

@keyframes battito {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.06); }
}
@keyframes anello {
  from { transform: scale(1);   opacity: 0.8; }
  to   { transform: scale(1.9); opacity: 0; }
}

/* --- Onde sonore --- */
.onde {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  margin-top: 2rem;
}
.onde span {
  width: 6px;
  height: 100%;
  border-radius: 3px;
  background: var(--buzzi-chiaro);
  animation: onda 1s ease-in-out infinite;
}
.onde span:nth-child(2) { animation-delay: 0.15s; }
.onde span:nth-child(3) { animation-delay: 0.30s; }
.onde span:nth-child(4) { animation-delay: 0.45s; }
.onde span:nth-child(5) { animation-delay: 0.60s; }

@keyframes onda {
  0%, 100% { transform: scaleY(0.3); }
  50%      { transform: scaleY(1); }
}

/* --- Scritta "In ascolto…" --- */
.stato {
  margin: 0.8rem 0 2rem;
  font-size: 0.9rem;
  opacity: 0.6;
  animation: lampeggio 1.6s ease-in-out infinite;
}
@keyframes lampeggio {
  50% { opacity: 0.25; }
}

/* --- Fumetto della chat --- */
.fumetto {
  background: white;
  padding: 1.2rem 2.2rem;
  border-radius: 1.5rem 1.5rem 1.5rem 0.3rem;
  box-shadow: 0 12px 30px rgba(0, 77, 58, 0.18);
  font-size: 2.2rem;
  font-weight: 600;
  color: var(--buzzi-medio);
}
.risposta {
  background: white;
  margin-top: 1.2rem;
  padding: 1.2rem 2.2rem;
  border-radius: 1.5rem 1.5rem 0.3rem 1.5rem;
  box-shadow: 0 12px 30px rgba(0, 77, 58, 0.18);
  font-size: 2.2rem;
  font-weight: 600;
  color: var(--buzzi-medio);
}

/* --- Parole che compaiono una alla volta --- */
.parola {
  display: inline-block;
  margin-right: 0.3em;
  opacity: 0;
  transform: translateY(12px);
}
.slidev-vclick-target:not(.slidev-vclick-hidden) .parola {
  animation: compari 0.45s ease-out forwards;
  animation-delay: calc(var(--i) * 0.25s);
}
@keyframes compari {
  to { opacity: 1; transform: translateY(0); }
}

.parola.chiave { color: var(--accento); }
</style>
---
transition: slide-left
---
# La mappa

<Grafo />
---
transition: slide-left
---
# Distanza

<Definizione titolo="Definizione" class="definizione">

La **distanza** $d(u, v)$ tra due nodi $u$ e $v$ è il **numero minimo di archi**
che bisogna attraversare per andare da $u$ a $v$.

- la distanza di un nodo da sé stesso è $d(u, u) = 0$
- se non esiste alcun percorso tra i due nodi, $d(u, v) = \infty$

</Definizione>

<div v-click class="mt-10 text-lg">

**Esempio:** $\;d(\text{Villaggio}, \text{Castello}) = 3$

Villaggio → Palude → Torre → Castello

</div>
---
transition: slide-left
clicks: 2
---

# E se fossero 100.000 luoghi?

<GrafoEnorme :avvia="$clicks >= 1" />

<div v-click="2" class="mt-3 text-sm">

Il grafo delle **amicizie di Facebook** ha *miliardi* di nodi:
trovare con la forza bruta la distanza tra due persone è molto oneroso. Serve un **algoritmo VELOCE**.

</div>
---
transition: slide-left
clicks: 5
scene:
  - {}
  - cerchi: [Miniera]
    freccia: { verso: Miniera, testo: nodo, dx: 0, dy: 140 }
  - percorso: [Foresta, Ponte]
    freccia: { verso: [Foresta, Ponte], testo: arco, dx: 0, dy: 120 }
  - cerchi: [Foresta]
    evidenzia: [Villaggio, Ponte, Miniera]
    evidenziaArchi: [[Foresta, Villaggio], [Foresta, Ponte], [Foresta, Miniera]]
  - percorso: [Villaggio, Foresta, Ponte, Lago, Castello]
  - percorso: [Villaggio, Palude, Torre, Castello]
    colorePercorso: var(--accento)
---

# Le parti di un grafo

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center mt-4">

<Grafo :ingresso="false" v-bind="$frontmatter.scene[$clicks] || {}" />

<div class="parti">

<div v-click="1">

**Nodo** (o vertice): un luogo.

</div>

<div v-click="2">

**Arco**: un collegamento diretto tra due nodi.

</div>

<div v-click="3">

**Vicini** di un nodo: i nodi collegati a esso da un arco.
<br>*Es.: i vicini della Foresta sono Villaggio, Ponte e Miniera.*

</div>

<div v-click="4">

**Cammino**: una sequenza di archi consecutivi che porta da un nodo a un altro.

</div>

<div v-click="5">

**Distanza**: la lunghezza (numero di archi) del cammino **più corto**.
<br>*Es.: $d(\text{Villaggio}, \text{Castello}) = 3$*

</div>

</div>
</div>

<style>
.parti {
  font-size: 0.95rem;
  line-height: 1.4;
}
.parti > div {
  margin-bottom: 0.9rem;
  padding-left: 0.8rem;
  border-left: 4px solid transparent;
  transition: opacity 0.3s, border-color 0.3s;
}
.parti .slidev-vclick-current { border-left-color: var(--accento); }
.parti .slidev-vclick-prior   { opacity: 0.45; }
</style>
---
transition: slide-left
zoom: 0.9
---

# Che cos'è un grafo?

<Definizione titolo="Definizione ">

Un **grafo** è una coppia

$$
G = (V,\, E)
$$

- $V$ è un insieme finito di **nodi** (o vertici)
- $E \subseteq \{\, \{u, v\} : u, v \in V,\ u \neq v \,\}$ è un insieme di **archi**, cioè di coppie di nodi

<span class="text-sm opacity-70">Se gli archi hanno un verso (grafo **orientato**), $E$ contiene coppie ordinate $(u, v)$.</span>

</Definizione>

<div class="grid grid-cols-2 gap-10 mt-6">

<div v-click>

**Nella nostra mappa**

$V = \{\text{Villaggio}, \text{Foresta}, \text{Ponte}, \dots, \text{Torre}\}$

$E = \{\,\{\text{Villaggio}, \text{Foresta}\},\ \{\text{Foresta}, \text{Ponte}\},\ \dots\,\}$

$|V| = 8 \qquad |E| = 10$

</div>

</div>
---
transition: slide-left
zoom: 0.9
clicks: 3
scene:
  - { grafo: {}, matrice: {} }
  - grafo: { percorso: [Foresta, Ponte] }
    matrice: { celle: [[Foresta, Ponte], [Ponte, Foresta]] }
  - grafo: { cerchi: [Foresta], evidenzia: [Villaggio, Ponte, Miniera] }
    matrice: { riga: Foresta }
  - grafo: {}
    matrice: { diagonale: true }
---

# La matrice di adiacenza

<Definizione titolo="Definizione · Matrice di adiacenza">

Per un grafo con $n$ nodi è una tabella $n \times n$ in cui $M[i][j] = 1$ se esiste l'arco tra $i$ e $j$, altrimenti $M[i][j] = 0$.

</Definizione>

<div class="grid grid-cols-[3fr_2fr] gap-6 items-center mt-5">
  <Grafo :ingresso="false" v-bind="$frontmatter.scene[$clicks].grafo" />
  <Matrice class="piccola" v-bind="$frontmatter.scene[$clicks].matrice" />
</div>

<div class="mt-3 text-sm">

<v-switch>
<template #1>

L'arco Foresta–Ponte compare **due volte**: in $M[\text{For}][\text{Pon}]$ e in $M[\text{Pon}][\text{For}]$.

</template>
<template #2>

La **riga** della Foresta elenca i suoi **vicini**: Villaggio, Ponte, Miniera.

</template>
<template #3>

La **diagonale** è tutta 0 (nessun nodo è collegato a sé stesso) e la matrice è **simmetrica** rispetto a essa.

</template>
</v-switch>

</div>
---
transition: slide-left
zoom: 0.9
clicks: 2
nodi:
  - { id: A, x: 120, y: 90 }
  - { id: B, x: 480, y: 90 }
  - { id: C, x: 480, y: 370 }
  - { id: D, x: 120, y: 370 }
archi: [[A, B], [B, C], [C, D], [D, A], [A, C]]
scene:
  - { grafo: {}, matrice: {} }
  - grafo: { evidenziaArchi: [[A, B]] }
    matrice: { celle: [[A, B], [B, A]] }
  - { grafo: {}, matrice: { diagonale: true } }
---

# Orientato o non orientato?

<div class="grid grid-cols-2 gap-10 mt-4">

<div>

### Non orientato

<div class="text-sm opacity-70 mb-3">Strade a doppio senso · amicizie su Facebook</div>

<div class="flex items-center gap-4">
  <div class="w-1/2">
    <Grafo :nodi="$frontmatter.nodi" :archi="$frontmatter.archi"
           forma="cerchio" viewBox="0 0 600 460"
           v-bind="$frontmatter.scene[$clicks].grafo" />
  </div>
  <Matrice :nodi="$frontmatter.nodi" :archi="$frontmatter.archi"
           v-bind="$frontmatter.scene[$clicks].matrice" />
</div>

</div>

<div>

### Orientato

<div class="text-sm opacity-70 mb-3">Sensi unici · follower su Instagram</div>

<div class="flex items-center gap-4">
  <div class="w-1/2">
    <Grafo :nodi="$frontmatter.nodi" :archi="$frontmatter.archi" orientato
           forma="cerchio" viewBox="0 0 600 460"
           v-bind="$frontmatter.scene[$clicks].grafo" />
  </div>
  <Matrice :nodi="$frontmatter.nodi" :archi="$frontmatter.archi" orientato
           v-bind="$frontmatter.scene[$clicks].matrice" />
</div>

</div>
</div>

<div v-click="1" class="mt-6 text-sm">

**Non orientato**: l'arco $\{A, B\}$ si percorre nei due sensi, quindi $M[A][B] = M[B][A] = 1$.
**Orientato**: $A \to B$ non implica $B \to A$, quindi $M[B][A] = 0$.

</div>

<div v-click="2" class="mt-2 text-sm">

La matrice di un grafo **non orientato** è sempre **simmetrica** rispetto alla diagonale; quella di un grafo orientato, in generale, no.

</div>
---
transition: slide-left
zoom: 0.9
clicks: 2
nodi:
  - { id: A, x: 120, y: 90 }
  - { id: B, x: 480, y: 90 }
  - { id: C, x: 480, y: 370 }
  - { id: D, x: 120, y: 370 }
archi:       [[A, B], [B, C], [C, D], [D, A], [A, C]]
archiPesati: [[A, B, 4], [B, C, 2], [C, D, 3], [D, A, 7], [A, C, 9]]
scene:
  - { gsx: {}, msx: {}, gdx: {}, mdx: {} }
  - gsx: { percorso: [A, C] }
    msx: { celle: [[A, C]] }
    gdx: { percorso: [A, C] }
    mdx: { celle: [[A, C]] }
  - gsx: { percorso: [A, C] }
    msx: { celle: [[A, C]] }
    gdx: { percorso: [A, B, C], colorePercorso: 'var(--accento)' }
    mdx: { celle: [[A, B], [B, C]] }
---

# Pesato o non pesato?

<div class="grid grid-cols-2 gap-10 mt-4">

<div>

### Non pesato

<div class="text-sm opacity-70 mb-3">Conta solo <b>se</b> due luoghi sono collegati</div>

<div class="flex items-center gap-4">
  <div class="w-1/2">
    <Grafo :nodi="$frontmatter.nodi" :archi="$frontmatter.archi"
           forma="cerchio" viewBox="0 0 600 460"
           v-bind="$frontmatter.scene[$clicks].gsx" />
  </div>
  <Matrice :nodi="$frontmatter.nodi" :archi="$frontmatter.archi"
           v-bind="$frontmatter.scene[$clicks].msx" />
</div>

</div>

<div>

### Pesato

<div class="text-sm opacity-70 mb-3">Ogni arco ha un costo: km, minuti, euro…</div>

<div class="flex items-center gap-4">
  <div class="w-1/2">
    <Grafo :nodi="$frontmatter.nodi" :archi="$frontmatter.archiPesati"
           forma="cerchio" viewBox="0 0 600 460"
           v-bind="$frontmatter.scene[$clicks].gdx" />
  </div>
  <Matrice :nodi="$frontmatter.nodi" :archi="$frontmatter.archiPesati" vuoto="—"
           v-bind="$frontmatter.scene[$clicks].mdx" />
</div>

</div>
</div>

<div v-click="1" class="mt-6 text-sm">

Senza pesi, $C$ è a distanza **1** da $A$. Con i pesi, l'arco diretto $A \to C$ costa **9**.

</div>

<div v-click="2" class="mt-2 text-sm">

Ma $A \to B \to C$ costa $4 + 2 = 6$: **più archi, meno costo!** In un grafo pesato la distanza è la **somma minima dei pesi**.

</div>
---
transition: slide-left
zoom: 0.85
clicks: 3
albero:
  - [Villaggio, Foresta]
  - [Villaggio, Palude]
  - [Foresta, Ponte]
  - [Foresta, Miniera]
  - [Ponte, Lago]
  - [Palude, Torre]
  - [Torre, Castello]
scene:
  - {}
  - percorso: [Villaggio, Foresta, Miniera, Torre, Palude, Villaggio]
    colorePercorso: 'var(--accento)'
  - {}
  - percorso: [Villaggio, Palude, Torre, Castello]
---

# Un caso speciale: l'albero

<Definizione titolo="Definizione">

Un **albero** è un grafo **connesso** (da ogni nodo si raggiunge ogni altro) e **senza cicli**.
<br>Con $n$ nodi ha sempre esattamente $n - 1$ archi, e tra due nodi esiste **un solo** cammino.

</Definizione>

<div class="grid grid-cols-[3fr_2fr] gap-6 items-center mt-5">
  <Grafo :ingresso="false"
         v-bind="$frontmatter.scene[$clicks]"
         :archi="$clicks >= 2 ? $frontmatter.albero : undefined" />
  <Matrice v-click="2" class="piccola" :archi="$frontmatter.albero" />
</div>

<div class="mt-3 text-sm">

<v-switch>
<template #1>

Questo è un **ciclo**: un cammino che torna al punto di partenza. Un albero non ne ha.

</template>
<template #2>

Togliamo 3 archi: ne restano $8 - 1 = 7$ e nessun ciclo, quindi è un **albero**. Nella matrice solo $2(n-1) = 14$ celle su 64 valgono 1.

</template>
<template #3>

Ora da Villaggio a Castello c'è **un solo** cammino possibile.

</template>
</v-switch>

</div>
---
transition: slide-left
---

# La matrice di adiacenza, caso per caso

<div class="text-sm opacity-70 mb-2">n = numero di nodi, m = numero di archi</div>

| Grafo | Nelle celle | Simmetrica? | Celle non vuote |
|---|---|:---:|:---:|
| Non orientato | 1 se c'è l'arco, 0 se no | sì | $2m$ |
| Orientato | 1 se c'è l'arco $i \to j$ | no | $m$ |
| Pesato | il **peso** dell'arco (un simbolo speciale se manca) | se non orientato | come sopra |
| Albero | come un non orientato | sì | $2(n-1)$ |

---
transition: slide-left
---


<Definizione titolo="Il problema">

La matrice occupa **sempre** $n^2$ celle, anche quando gli archi sono pochi.
<br>Con 100.000 nodi: $10^{10}$ celle, cioè circa **10 GB** anche usando un solo byte per cella!
<br>Serve un'altra rappresentazione: le **liste di adiacenza**.

</Definizione>
---
transition: slide-left
clicks: 1
---

# Dai nomi ai numeri

<Grafo :ingresso="false" :numeri="$clicks >= 1" altezza="290px" />

<div v-click="1" class="mt-4">

| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Villaggio | Foresta | Palude | Miniera | Ponte | Torre | Lago | Castello |

</div>

<!--
**⏱ 2 minuti**

**Cosa dire:** "Il computer non sa cos'è una Foresta. Diamo un numero a ogni luogo, partendo da 0, così possiamo usarlo come indice di un vector."

**Cosa devi sapere tu:**
- Partire da 0 non è un caso. In *mincammino2* i nodi vanno da 0 a N−1 e si parte dal nodo 0, quindi il Villaggio è già "al posto giusto".
- **Trappola da segnalare:** molti problemi più vecchi numerano i nodi da 1 a N (per esempio *dijkstra* e *Sentieri bollenti*). Lì si dichiara `adj(N+1)` e la casella 0 resta vuota, oppure si toglie 1 a ogni nodo letto. È uno degli errori più comuni in gara.
-->
---
transition: slide-left
---

# Come salviamo i sentieri?

<div class="grid grid-cols-[1fr_1.6fr] gap-10 items-center mt-4">

<div>

```txt {all|2,6,9}
8 10
0 1
0 2
2 5
5 7
1 4
4 6
6 7
1 3
3 5
4 5
```

<div class="text-xs opacity-60 mt-1">Prima riga: N nodi, M archi</div>

</div>

<div>

<div class="text-2xl leading-snug">
Il personaggio è nella <b>Foresta (1)</b>.<br>Dove può andare?
</div>

<div v-click class="mt-8">

Devo leggere **tutte** le righe e cercare quelle in cui compare l'1.

</div>

<div v-click class="mt-4">

Con **un milione** di archi, lo faccio un milione di volte **a ogni passo**. Troppo lento!
<br>Vorrei poter chiedere direttamente: **«dammi i vicini di 1»**.

</div>

</div>
</div>

<!--
**⏱ 4 minuti**

**Cosa dire:** "Con questo elenco, per rispondere devo leggere tutte le righe e cercare quelle dove compare l'1. Se gli archi sono un milione, lo faccio un milione di volte per ogni passo. Troppo lento. Vorrei poter chiedere direttamente: dammi i vicini di 1."

**Cosa devi sapere tu (per i ragazzi di quinta, se chiedono):**
- Un'alternativa classica è la matrice di adiacenza: una tabella N×N con 1 dove c'è un arco. È comoda, ma con N = 300.000 servirebbero 90 miliardi di caselle, ben oltre la memoria disponibile. Per questo in gara si usa quasi sempre la lista di adiacenze. Elena ha scelto bene.
- L'elenco di archi così com'è si chiama **lista di archi**. Non è sbagliata, ma non serve per visitare il grafo.
-->
---
transition: slide-left
zoom: 0.9
---

# La lista di adiacenze

<div class="grid grid-cols-[1.4fr_1fr] gap-10 items-center mt-2">

<ListaAdiacenza :riga="$clicks >= 1 ? 1 : null" />

<div>

Ogni nodo ha il suo **cassetto** con dentro i suoi **vicini**.

<div v-click class="mt-6">

Dove posso andare dalla Foresta?
<br>Guardo `adj[1]`: **0, 4, 3**. Un'occhiata e basta.

</div>

<div v-click class="mt-6 text-sm">

**Controllo:** ogni sentiero compare **due volte**, quindi
<br>$2+3+2+2+3+4+2+2 = 20 = 2M$

</div>

</div>
</div>

<!--
**⏱ 4 minuti**

**Cosa dire:** "Ogni nodo ha la sua lista di vicini. Se voglio sapere dove posso andare dalla Foresta, guardo adj[1]: 0, 4, 3. Un'occhiata e basta."

**Cosa devi sapere tu:**
- È un *vector di vector*: un vector esterno lungo N, e dentro ogni casella un vector di vicini, di lunghezza diversa per ciascun nodo.
- Ogni sentiero compare due volte (0→1 in adj[0] e 1→0 in adj[1]) perché il grafo è non orientato. La somma delle lunghezze è quindi 2M = 20: un controllo veloce da far fare.
- L'ordine dei vicini dipende da come arrivano gli archi nell'input, e non conta per la correttezza.
-->
---
transition: slide-left
zoom: 0.9
clicks: 6
---

# In C++: un vector di vector

<div class="grid grid-cols-[1.25fr_1fr] gap-8 items-start mt-4">

```cpp {all|1-2|4|6-11|9-10|all|4}{at:1}
int N, M;
cin >> N >> M;

vector<vector<int>> adj(N);    // N cassetti vuoti

for (int i = 0; i < M; i++) {
    int a, b;
    cin >> a >> b;
    adj[a].push_back(b);       // b è vicino di a
    adj[b].push_back(a);       // a è vicino di b
}
```

<div class="text-sm">

<div v-if="$clicks === 1" class="spiegazione">

Dalla prima riga leggiamo **N** (nodi) e **M** (archi).

</div>

<div v-if="$clicks === 2" class="spiegazione">

`adj` è un **vector di vector**: un vector esterno con **N cassetti**, all'inizio vuoti.
<br>Ogni cassetto è un `vector<int>` che può crescere quanto serve.

</div>

<div v-if="$clicks === 3" class="spiegazione">

Per ognuno degli **M** archi leggiamo i due estremi, **a** e **b**.

</div>

<div v-if="$clicks === 4" class="spiegazione">

`push_back` aggiunge un elemento **in fondo** al cassetto.
<br>Lo facciamo **due volte** perché il grafo è **non orientato**: il sentiero si percorre nei due sensi.

</div>

<div v-if="$clicks === 5" class="spiegazione">

Ora "dammi i vicini di 1" è un semplice ciclo:

```cpp
for (int v : adj[1])
    cout << v << " ";   // 0 4 3
```

</div>

<div v-if="$clicks === 6" class="spiegazione">

<Definizione titolo="Attenzione">

Se i nodi sono numerati **da 1 a N**, `adj(N)` non basta: il nodo N finirebbe fuori dal vector!
<br>Si usa `adj(N + 1)` (la casella 0 resta vuota) oppure si toglie 1 a ogni nodo letto.

</Definizione>

</div>

</div>
</div>

<style>
.spiegazione {
  animation: appare-spiegazione 0.4s ease-out;
}
@keyframes appare-spiegazione {
  from { opacity: 0; transform: translateY(8px); }
}
</style>

<!--
- Ricordare `#include <vector>` (o `bits/stdc++.h`) e `using namespace std;`.
- Se chiedono: con un grafo **orientato** basta un solo push_back, `adj[a].push_back(b)`.
- La trappola 1…N è uno degli errori più comuni in gara.
-->
---
transition: slide-left
zoom: 0.85
---

# Pratica 1 · Vicini e gradi

<Timer :minuti="10" class="absolute top-8 right-12" />

<Definizione titolo="Consegna · la trovate su Classroom">

Leggete il grafo dal file `mappa.txt` e stampate, per ogni nodo, i suoi **vicini** e il suo **grado** (quanti vicini ha).

</Definizione>

<div class="grid grid-cols-[1fr_1.7fr] gap-8 mt-5 items-start">

<div>

```txt [mappa.txt]
8 10
0 1
0 2
2 5
5 7
1 4
4 6
6 7
1 3
3 5
4 5
```

</div>

<div>

```txt [Output atteso]
0: 1 2  (grado 2)
1: 0 4 3  (grado 3)
2: 0 5  (grado 2)
3: 1 5  (grado 2)
4: 1 6 5  (grado 3)
5: 2 7 3 4  (grado 4)
6: 4 7  (grado 2)
7: 5 6  (grado 2)
```

<div v-click class="mt-4 text-sm">

💡 **Suggerimento:** quanti elementi ci sono in un cassetto? `adj[i].size()`

</div>

<div v-click class="mt-3 text-sm">

🚀 **Per chi finisce prima**
1. Quale luogo ha **più vicini**?
2. Togliete la **seconda** `push_back` e guardate cosa cambia.

</div>

</div>
</div>

<!--
**⏱ 10 minuti (minuti 25–35)**

**Risposte per chi finisce prima:**
1. La **Torre (5)**, con grado 4.
2. Senza `adj[b].push_back(a)` il grafo diventa di fatto **orientato**: ogni arco è salvato solo da `a` verso `b`. Con questo input l'output diventa:
   `0: 1 2` · `1: 4 3` · `2: 5` · `3: 5` · `4: 6 5` · `5: 7` · `6: 7` · `7:` (vuoto!)
   La somma dei gradi scende da 2M = 20 a **M = 10**, e il Castello (7) non ha più vicini: da lì "non si va da nessuna parte".

**Leggere da file:** `./programma < mappa.txt`, oppure all'inizio del main `freopen("mappa.txt", "r", stdin);`

**Soluzione:**
```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int N, M;
    cin >> N >> M;
    vector<vector<int>> adj(N);
    for (int i = 0; i < M; i++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    for (int i = 0; i < N; i++) {
        cout << i << ":";
        for (int v : adj[i]) cout << " " << v;
        cout << "  (grado " << adj[i].size() << ")\n";
    }
}
```
-->

---
transition: slide-left
clicks: 3
scene:
  - sasso: Villaggio
    distanze: { Villaggio: 0 }
  - sasso: Villaggio
    distanze: { Villaggio: 0, Foresta: 1, Palude: 1 }
    evidenzia: [Foresta, Palude]
    evidenziaArchi: [[Villaggio, Foresta], [Villaggio, Palude]]
  - sasso: Villaggio
    distanze: { Villaggio: 0, Foresta: 1, Palude: 1, Ponte: 2, Miniera: 2, Torre: 2 }
    evidenzia: [Foresta, Palude, Ponte, Miniera, Torre]
    evidenziaArchi: [[Villaggio, Foresta], [Villaggio, Palude], [Foresta, Ponte], [Foresta, Miniera], [Palude, Torre]]
  - sasso: Villaggio
    distanze: { Villaggio: 0, Foresta: 1, Palude: 1, Ponte: 2, Miniera: 2, Torre: 2, Lago: 3, Castello: 3 }
    evidenzia: [Foresta, Palude, Ponte, Miniera, Torre, Lago]
    evidenziaArchi: [[Villaggio, Foresta], [Villaggio, Palude], [Foresta, Ponte], [Foresta, Miniera], [Palude, Torre], [Ponte, Lago], [Torre, Castello]]
---

# La visita in ampiezza (BFS)

<div class="text-lg italic opacity-80 mb-2">
Un sasso nello stagno: l'onda raggiunge prima i luoghi vicini, poi quelli più lontani.
</div>

<Grafo :ingresso="false" altezza="300px" v-bind="$frontmatter.scene[$clicks]" />

<div class="mt-2 text-sm h-6">
  <div v-if="$clicks === 1" class="ondata"><b>Prima ondata:</b> tutti i luoghi a <b>1</b> sentiero dal Villaggio.</div>
  <div v-if="$clicks === 2" class="ondata"><b>Seconda ondata:</b> i loro vicini che <b>non abbiamo ancora visto</b>.</div>
  <div v-if="$clicks === 3" class="ondata"><b>Terza ondata:</b> il Castello è a distanza <b>3</b>, come avevamo trovato a mano!</div>
</div>

<style>
.ondata { animation: appare-ondata 0.4s ease-out; }
@keyframes appare-ondata {
  from { opacity: 0; transform: translateY(6px); }
}
</style>

<!--
**Cosa dire:** "Partiamo dal Villaggio. Prima ondata: tutti i luoghi a 1 sentiero. Seconda ondata: i loro vicini che non abbiamo ancora visto. E così via. Quando un luogo viene toccato per la prima volta, abbiamo trovato la sua distanza."

**Il cuore della BFS:**
- La BFS (*Breadth-First Search*, visita in ampiezza) elabora **tutti** i nodi a distanza d prima di qualunque nodo a distanza d+1.
- Per questo, la prima volta che raggiunge un nodo lo fa con il cammino più corto possibile: non c'è mai bisogno di tornare a correggere.
- Vale **solo se tutti gli archi costano uguale**. È esattamente il punto che rompiamo con Dijkstra.
- Costo: ogni nodo entra in coda una volta e ogni arco si guarda una volta → **O(N + M)**. Con N = 300.000 è istantaneo.

**Se chiedono perché la Torre arriva dalla Palude e non dalla Miniera:** entrambe sono a distanza 1… no: Palude è a distanza 1, Miniera a distanza 2. La Torre viene toccata per la prima volta quando si elabora la Palude (prima ondata), quindi la sua distanza è 1 + 1 = 2. Quando poi la Miniera la guarda, è già vista: si ignora.

**Distanze finali dal Villaggio:** 0 Villaggio · 1 Foresta, Palude · 2 Ponte, Miniera, Torre · 3 Lago, Castello.
-->
---
transition: slide-left
clicks: 8
---

# La coda, passo per passo

<CodaBFS :passo="$clicks" />

<div v-if="$clicks === 8" class="mt-3 text-sm finale">

Guardate la coda: **0 | 1 2 | 4 3 5 | 6 7**. Le ondate sono già in ordine!

</div>

<style>
.finale { animation: appare-finale 0.5s ease-out; }
@keyframes appare-finale {
  from { opacity: 0; transform: translateY(6px); }
}
</style>

<!--
**⏱ 5 minuti. È la slide più importante da far "vedere".**

**Cosa dire:** "Non cancelliamo niente dalla coda. Spostiamo solo il dito, cioè la testa, in avanti. Quando la testa supera la fine, abbiamo finito."

**Cosa devi sapere tu:**
- Nella coda i nodi compaiono ordinati per distanza: 0 | 1 2 | 4 3 5 | 6 7. Ecco le ondate, visibili nella coda.
- Usare vector + testa invece di `queue` è un trucco legittimo anche in gara, e funziona perché ogni nodo entra una volta sola (al massimo N elementi).
- Confronto con Python: lì si usa `deque` con `popleft()`. Attenzione a `list.pop(0)`, che è lenta: è lo stesso motivo per cui in C++ non "cancelliamo" dal vector.

**Al passo 5 (prendo 3):** i vicini di 3 sono 1 e 5, entrambi già visti, quindi non entra nessuno. È il controllo `dist[v] == -1` che lo impedisce.

**Se chiedono, partendo dal Castello (7):** distanze 0 → 3 · 1 → 3 · 2 → 2 · 3 → 2 · 4 → 2 · 5 → 1 · 6 → 1 · 7 → 0.
-->
---
transition: slide-left
zoom: 0.9
nomi: [Villaggio, Foresta, Palude, Miniera, Ponte, Torre, Lago, Castello]
soluzione: [0, 1, 1, 2, 2, 2, 3, 3]
distanze: { Villaggio: 0, Foresta: 1, Palude: 1, Miniera: 2, Ponte: 2, Torre: 2, Lago: 3, Castello: 3 }
---

# Il risultato della BFS

<div class="mt-3">
  <Grafo :ingresso="false" numeri colora-ondate altezza="260px"
         :distanze="$frontmatter.distanze" />
</div>

<table class="tabella-bfs mt-4">
  <tr>
    <th>Nodo</th>
    <th v-for="(nome, i) in $frontmatter.nomi" :key="i">{{ i }}<br><span>{{ nome }}</span></th>
  </tr>
  <tr>
    <th>Distanza</th>
    <td v-for="(d, i) in $frontmatter.soluzione" :key="i" :class="'o' + d">{{ d }}</td>
  </tr>
</table>

<style>
.tabella-bfs {
  width: 100%;
  border-collapse: separate;
  border-spacing: 4px;
  font-size: 0.9rem;
}
.tabella-bfs tr { background: transparent; }
.tabella-bfs th,
.tabella-bfs td {
  padding: 0.4rem;
  border: none;
  border-radius: 8px;
  text-align: center;
}
.tabella-bfs th {
  background: var(--buzzi-medio);
  color: white;
  font-weight: 700;
}
.tabella-bfs th span {
  font-size: 0.7rem;
  font-weight: 400;
  color: var(--buzzi-tenue);
}
.tabella-bfs td {
  height: 2.4rem;
  background: white;
  color: var(--buzzi-scuro);
  font-size: 1.1rem;
  font-weight: 700;
}
.tabella-bfs td.o0 { background: var(--buzzi); color: white; }
.tabella-bfs td.o1 { background: var(--ondata-1); }
.tabella-bfs td.o2 { background: var(--ondata-2); }
.tabella-bfs td.o3 { background: var(--ondata-3); }
</style>

<!--
**Ondate:** 1 → Foresta, Palude · 2 → Miniera, Ponte, Torre · 3 → Lago, Castello.
-->
---
transition: slide-left
zoom: 0.9
clicks: 8
righe:
  - { t: "metti 0 in coda, distanza[0] = 0", l: 0 }
  - { t: "finché la coda non è finita:", l: 0 }
  - { t: "prendi u dalla testa", l: 1 }
  - { t: "per ogni vicino v di u:", l: 1 }
  - { t: "se v non è mai stato visto:", l: 2 }
  - { t: "distanza[v] = distanza[u] + 1", l: 3 }
  - { t: "metti v in fondo alla coda", l: 3 }
accese: [[], [], [1], [2], [3], [4], [5, 6, 7], [5], []]
---

# Il codice della BFS

<div class="grid grid-cols-[1fr_1.25fr] gap-8 items-start mt-4">

<div>

<div class="titoletto-bfs">L'idea, in italiano</div>

<div class="pseudo">
  <div
    v-for="(r, i) in $frontmatter.righe" :key="i"
    class="riga-pseudo"
    :class="{
      attiva: $frontmatter.accese[$clicks].includes(i + 1),
      spenta: $frontmatter.accese[$clicks].length > 0 && !$frontmatter.accese[$clicks].includes(i + 1),
    }"
    :style="{ paddingLeft: (r.l * 1.4 + 0.8) + 'rem' }"
  >{{ r.t }}</div>
</div>

<div class="mt-4 text-sm h-12">
  <div v-if="$clicks === 6" class="nota-bfs">
    Il controllo si fa <b>subito</b>, quando <code>v</code> entra in coda: così ogni nodo entra <b>una volta sola</b>.
  </div>
  <div v-if="$clicks === 7" class="nota-bfs">
    <code>-1</code> fa due lavori: all'inizio vuol dire <b>«mai visto»</b>, alla fine <b>«non raggiungibile»</b>.
  </div>
</div>

</div>

<div class="codice-bfs" :class="{ nascosto: $clicks < 1 }">

<div class="titoletto-bfs">In C++</div>

```cpp {all|1-5|7,17|8-9|10-11,16|12-15|1,12|all}{at:2}
vector<int> dist(N, -1);        // -1 = "mai visto"
vector<int> coda;
coda.push_back(0);
dist[0] = 0;
int testa = 0;

while (testa < (int)coda.size()) {
    int u = coda[testa];
    testa++;
    for (int j = 0; j < (int)adj[u].size(); j++) {
        int v = adj[u][j];
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            coda.push_back(v);
        }
    }
}
```

</div>
</div>

<style>
.titoletto-bfs {
  margin-bottom: 0.4rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--buzzi);
}
.pseudo {
  padding: 0.8rem 0;
  border-left: 6px solid var(--buzzi);
  border-radius: 0.8rem;
  background: white;
  box-shadow: 0 10px 25px rgba(0, 77, 58, 0.10);
  font-size: 0.95rem;
}
.riga-pseudo {
  padding: 0.3rem 0.8rem;
  color: var(--buzzi-scuro);
  transition: opacity 0.3s, background 0.3s, color 0.3s;
}
.riga-pseudo.attiva {
  background: #fbe9e3;
  color: var(--accento);
  font-weight: 700;
}
.riga-pseudo.spenta { opacity: 0.35; }

.codice-bfs { transition: opacity 0.5s, transform 0.5s; }
.codice-bfs.nascosto {
  opacity: 0;
  transform: translateX(20px);
}

.nota-bfs { animation: appare-nota 0.4s ease-out; }
@keyframes appare-nota {
  from { opacity: 0; transform: translateY(6px); }
}
</style>

<!--
**⏱ 6 minuti**

**Cosa dire:** far notare che `-1` fa due lavori insieme: dice "non visitato" e, alla fine, "non raggiungibile". È proprio quello che chiede mincammino2.

**Cosa devi sapere tu:**
- Il `(int)` davanti a `size()` evita un warning (confronto tra intero con segno e senza segno). Se i ragazzi lo dimenticano funziona lo stesso, ma è meglio abituarli.
- **Errore tipico:** segnare `dist[v]` solo quando v viene *preso* dalla coda e non quando viene *inserito*. Così lo stesso nodo può entrare in coda più volte. Il controllo va fatto subito, come nel codice.
-->
---
transition: slide-left
zoom: 0.9
---

# Pratica 2 · mincammino2

<Timer :minuti="25" class="absolute top-8 right-12" />

<div class="flex items-center gap-6 mt-2">
  <a href="https://training.olinfo.it/task/mincammino2" target="_blank" class="link-problema">training.olinfo.it/task/mincammino2</a>
  <div class="obiettivo">🎯 Obiettivo: <b>40 / 100</b></div>
</div>

<div class="mt-4 text-sm opacity-80">È la BFS che abbiamo appena scritto, con tre differenze:</div>

<div class="grid grid-cols-3 gap-5">

<Definizione v-click titolo="1 · Archi orientati">

Si va solo da `X[i]` a `Y[i]`: **una sola** `push_back`.

```cpp
adj[X[i]].push_back(Y[i]);
```

</Definizione>

<Definizione v-click titolo="2 · Archi con un peso">

Il peso va in una lista **parallela**, e la distanza diventa `D[u] + peso`.

```cpp
peso[X[i]].push_back(P[i]);
// ...
D[v] = D[u] + peso[u][j];
```

</Definizione>

<Definizione v-click titolo="3 · Niente cin">

Gli archi sono già nei vector `X`, `Y`, `P`: si consegna **solo la funzione**.

```cpp
void mincammino(int N, int M,
    vector<int> X, vector<int> Y,
    vector<int> P,
    vector<long long>& D)
```

</Definizione>

</div>

<div v-click class="mt-4 text-sm">

🚀 **Per chi finisce prima:** *Ponti*. Stessa BFS, lanciata da ogni nodo non ancora visitato.

</div>

<style>
.link-problema {
  padding: 0.35rem 0.9rem;
  border: 2px solid var(--buzzi);
  border-radius: 999px;
  background: white;
  color: var(--buzzi) !important;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 0.9rem;
  text-decoration: none;
}
.obiettivo {
  padding: 0.35rem 1rem;
  border-radius: 999px;
  background: var(--accento);
  color: white;
  font-size: 1.1rem;
}
.obiettivo b { color: white; }
</style>

<!--
**⏱ 25 minuti (minuti 50–75)**

**Annuncia l'obiettivo dei 40 punti PRIMA di iniziare.** Con una classe agitata, vedere "40/100" senza sapere che è il risultato atteso scoraggia. Sapendolo, diventa un traguardo. E chi chiede "perché non 100?" ti ha appena aperto la porta a Dijkstra.

**Soluzione da 40 punti (verificata):**
```cpp
#include <vector>
using namespace std;

void mincammino(int N, int M, vector<int> X, vector<int> Y, vector<int> P, vector<long long>& D) {
    vector<vector<int>> adj(N), peso(N);
    for (int i = 0; i < M; i++) {
        adj[X[i]].push_back(Y[i]);
        peso[X[i]].push_back(P[i]);
    }

    for (int i = 0; i < N; i++) D[i] = -1;

    vector<int> coda;
    coda.push_back(0);
    D[0] = 0;
    int testa = 0;

    while (testa < (int)coda.size()) {
        int u = coda[testa];
        testa++;
        for (int j = 0; j < (int)adj[u].size(); j++) {
            int v = adj[u][j];
            if (D[v] == -1) {
                D[v] = D[u] + peso[u][j];
                coda.push_back(v);
            }
        }
    }
}
```

**Come provarla in locale (falla vedere tu, una volta):**
```
g++ grader.cpp mincammino2.cpp -o mc
./mc < mincammino2.input1.txt      → deve stampare: 0 1 2 2
```

**Perché fa proprio 40 punti:**
- Subtask "albero": ogni nodo ha un solo arco entrante, quindi c'è un solo cammino e qualunque visita trova la somma giusta.
- Subtask "pesi tutti 1": la BFS con i pesi è identica alla BFS normale.
- Negli altri casi sbaglia (193 errori su 300 nel test).

**`D` è `long long`:** i pesi arrivano a 10⁹ e su un cammino lungo la somma supera il massimo di un `int` (circa 2·10⁹). Chi salva le distanze in un `vector<int>` d'appoggio passa gli esempi ma sbaglia i test grandi.

**Ponti (per chi finisce prima):** stessa BFS lanciata da ogni nodo non ancora visitato, contando quante volte si parte. Risposta = numero di componenti − 1. Input da file (`input.txt` / `output.txt`), grafo **non orientato** (due `push_back`).
-->
---
transition: slide-left
clicks: 4
scene:
  - esploratore: Villaggio
    evidenzia: [Villaggio]
    distanze: { Villaggio: 1 }
  - esploratore: Lago
    percorso: [Villaggio, Palude, Torre, Ponte, Lago]
    colorePercorso: 'var(--accento)'
    distanze: { Villaggio: 1, Palude: 2, Torre: 3, Ponte: 4, Lago: 5 }
  - esploratore: Torre
    evidenzia: [Villaggio, Palude, Torre, Ponte, Lago]
    evidenziaArchi: [[Villaggio, Palude], [Palude, Torre], [Torre, Ponte], [Ponte, Lago]]
    colorePercorso: 'var(--accento)'
    distanze: { Villaggio: 1, Palude: 2, Torre: 3, Ponte: 4, Lago: 5 }
    freccia: { verso: Lago, testo: "niente di nuovo", dx: -150, dy: 130 }
  - esploratore: Castello
    evidenzia: [Villaggio, Palude, Torre, Ponte, Lago, Miniera]
    evidenziaArchi: [[Villaggio, Palude], [Palude, Torre], [Torre, Ponte], [Ponte, Lago], [Torre, Miniera], [Torre, Castello]]
    colorePercorso: 'var(--accento)'
    distanze: { Villaggio: 1, Palude: 2, Torre: 3, Ponte: 4, Lago: 5, Miniera: 6, Castello: 7 }
    cerchi: [Torre]
  - esploratore: Foresta
    evidenzia: [Villaggio, Palude, Torre, Ponte, Lago, Miniera, Foresta]
    evidenziaArchi: [[Villaggio, Palude], [Palude, Torre], [Torre, Ponte], [Ponte, Lago], [Torre, Miniera], [Torre, Castello], [Villaggio, Foresta]]
    colorePercorso: 'var(--accento)'
    distanze: { Villaggio: 1, Palude: 2, Torre: 3, Ponte: 4, Lago: 5, Miniera: 6, Castello: 7, Foresta: 8 }
---

# La visita in profondità (DFS)

<div class="text-lg italic opacity-80 mb-1">
Un esploratore con un taccuino: a ogni bivio annota le strade nuove, poi segue sempre l'ultima che ha annotato.
</div>


<Grafo :ingresso="false" altezza="290px" v-bind="$frontmatter.scene[$clicks]" />

<div class="flex justify-between items-baseline mt-1 text-sm">
  <div class="h-6">
    <div v-if="$clicks === 1" class="tappa"><b>Segue sempre l'ultima strada annotata:</b> Villaggio → Palude → Torre → Ponte → Lago.</div>
    <div v-if="$clicks === 2" class="tappa">Dal Lago: il Ponte è già visitato e il Castello è già <b>sul taccuino</b> (l'ha annotato la Torre). Niente di nuovo: si riprende dall'ultima strada annotata.</div>
    <div v-if="$clicks === 3" class="tappa">Dal taccuino escono la <b>Miniera</b>, l'ultima annotata alla Torre, e poi il <b>Castello</b>.</div>
    <div v-if="$clicks === 4" class="tappa">Ultima pagina del taccuino: la <b>Foresta</b>, annotata per prima al Villaggio, visitata per ultima!</div>
  </div>
  <div class="text-xs opacity-60 whitespace-nowrap">● numero arancione = ordine di visita</div>
</div>

<style>
.tappa { animation: appare-tappa 0.4s ease-out; }
@keyframes appare-tappa {
  from { opacity: 0; transform: translateY(6px); }
}
</style>

<!--
**Cosa dire:** "La BFS si allargava a ondate. La DFS (*Depth-First Search*, visita in profondità) va sempre più lontano: a ogni luogo annota sul taccuino le strade nuove e segue sempre l'ultima annotata. Il taccuino è la **pila** che vedremo nel codice."

**Se un ragazzo nota che il Lago non è un vicolo cieco:** ha ragione! Il Castello non si visita dal Lago perché è già sul taccuino. È la differenza tra questa DFS "con la pila" e la DFS ricorsiva da manuale, che dal Lago andrebbe davvero al Castello.  
**Da far notare al clic 4:** la Foresta è a un solo sentiero dal Villaggio, eppure è l'ultima a essere visitata. Per questo la DFS **non** serve per le distanze minime. Serve invece per: componenti connesse, "si può arrivare da A a B?", cicli.

**Ordine di visita:** 0 2 5 4 6 3 7 1 (Villaggio, Palude, Torre, Ponte, Lago, Miniera, Castello, Foresta). È lo stesso che produce il codice con la pila nelle prossime slide.
-->
---
transition: slide-left
zoom: 0.9
clicks: 4
ordineBFS: [0, 1, 2, 4, 3, 5, 6, 7]
ordineDFS: [0, 2, 5, 4, 6, 3, 7, 1]
dist: [0, 1, 1, 2, 2, 2, 3, 3]
---

# La DFS: cosa cambia

<div class="grid grid-cols-[1.2fr_1fr] gap-8 items-start mt-2">

<div>

````md magic-move
```cpp
// BFS: coda, prendo dalla testa
vector<int> coda;
coda.push_back(0);
dist[0] = 0;
int testa = 0;

while (testa < (int)coda.size()) {
    int u = coda[testa];
    testa++;
    for (int j = 0; j < (int)adj[u].size(); j++) {
        int v = adj[u][j];
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            coda.push_back(v);
        }
    }
}
```
```cpp {*|7-8}
// DFS: pila, prendo dalla fine
vector<int> pila;
pila.push_back(0);
dist[0] = 0;

while (!pila.empty()) {
    int u = pila.back();
    pila.pop_back();
    for (int j = 0; j < (int)adj[u].size(); j++) {
        int v = adj[u][j];
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            pila.push_back(v);
        }
    }
}
```
````

</div>

<div>

<div class="chiavi" :class="{ nascosto: $clicks < 3 }">

  <div class="chiave">
    <div class="chiave-titolo">Coda · BFS</div>
    <div class="chiave-testo">il <b>primo</b> arrivato esce per <b>primo</b></div>
    <div class="fila">
      <span class="freccina">esce ⟵</span>
      <span class="chip">0</span><span class="chip">1</span><span class="chip">2</span>
      <span class="freccina">⟵ entra</span>
    </div>
  </div>

  <div class="chiave">
    <div class="chiave-titolo">Pila · DFS</div>
    <div class="chiave-testo">l'<b>ultimo</b> arrivato esce per <b>primo</b>, come una pila di piatti 🍽️</div>
    <div class="pila-disegno">
      <span class="freccina">entra ↓ ↑ esce</span>
      <span class="chip">2</span><span class="chip">1</span><span class="chip">0</span>
    </div>
  </div>

</div>

<div v-if="$clicks >= 4" class="ordini">
  <div class="ordine">
    <span class="etichetta-ordine">BFS</span>
    <span v-for="(x, i) in $frontmatter.ordineBFS" :key="'b' + i"
          class="chip" :class="'o' + $frontmatter.dist[x]" :style="{ '--i': i }">{{ x }}</span>
  </div>
  <div class="ordine">
    <span class="etichetta-ordine">DFS</span>
    <span v-for="(x, i) in $frontmatter.ordineDFS" :key="'d' + i"
          class="chip" :class="'o' + $frontmatter.dist[x]" :style="{ '--i': i + 8 }">{{ x }}</span>
  </div>
  <div class="text-xs opacity-70 mt-2">
    Colore = distanza vera dal Villaggio. La BFS va a ondate, la DFS <b>si tuffa</b>.
  </div>
</div>

</div>
</div>

<style>
/* --- Le due parole chiave --- */
.chiavi {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
  transition: opacity 0.5s, transform 0.5s;
}
.chiavi.nascosto {
  opacity: 0;
  transform: translateY(10px);
}
.chiave {
  padding: 0.7rem 0.8rem;
  border-left: 5px solid var(--buzzi);
  border-radius: 0.7rem;
  background: white;
  box-shadow: 0 8px 20px rgba(0, 77, 58, 0.10);
}
.chiave-titolo {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--buzzi);
}
.chiave-testo {
  margin: 0.3rem 0 0.6rem;
  font-size: 0.8rem;
  line-height: 1.3;
  color: var(--buzzi-scuro);
}
.fila {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
.pila-disegno {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
}
.freccina {
  font-size: 0.65rem;
  color: var(--accento);
  font-weight: 700;
  white-space: nowrap;
}

/* --- Caselline numerate --- */
.chip {
  width: 1.8rem;
  height: 1.8rem;
  display: inline-grid;
  place-items: center;
  border: 2px solid var(--buzzi-tenue);
  border-radius: 0.4rem;
  background: white;
  color: var(--buzzi-scuro);
  font-family: ui-monospace, Menlo, monospace;
  font-weight: 700;
  font-size: 0.85rem;
}
.chip.o0 { background: var(--buzzi); border-color: var(--buzzi); color: white; }
.chip.o1 { background: var(--ondata-1); }
.chip.o2 { background: var(--ondata-2); }
.chip.o3 { background: var(--ondata-3); }

/* --- Ordini di visita --- */
.ordini { margin-top: 1.2rem; }
.ordine {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-bottom: 0.4rem;
}
.ordine .chip {
  animation: entra-chip 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
  animation-delay: calc(var(--i) * 0.12s);
}
.etichetta-ordine {
  width: 2.8rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--buzzi-medio);
}
@keyframes entra-chip {
  from { opacity: 0; transform: scale(0.4); }
}
</style>

<!--
**⏱ 3 minuti, subito dopo la Pratica 2.**

**Cosa dire:** "La BFS si allarga a ondate. La DFS invece va dritta in profondità finché può, poi torna indietro. Sulla nostra mappa la BFS visita 0 1 2 4 3 5 6 7, la DFS 0 2 5 4 6 3 7 1: Palude, Torre, Ponte, Lago… si tuffa. Visitano gli stessi luoghi, ma la DFS non trova le distanze minime. Per esercizio: rifate Ponti con la DFS."

**Cosa devi sapere tu:**
- `pop_back()` è l'unica cosa nuova: toglie l'ultimo elemento del vector.
- Questa è la DFS "con la pila" ed è semplificata: va in profondità e trova tutto ciò che è raggiungibile, quindi per Ponti (componenti connesse) va benissimo. La DFS "da manuale" si scrive con la ricorsione e visita in un ordine un po' diverso. Se un ragazzo di quinta la conosce, digli che ha ragione e che va bene anche quella.
- Quando serve la DFS invece della BFS: componenti connesse, "si può arrivare da A a B?", cicli. **Mai** per le distanze minime.

**Se chiedono "ma allora che valori finiscono in dist con la DFS?":** con questo codice la DFS scrive Miniera = 3, Ponte = 3, Lago = 4, mentre le distanze vere sono 2, 2 e 3. Ecco perché la DFS non va usata per le distanze: `dist` qui serve solo come "già visto".
-->
---
transition: slide-left
zoom: 0.9
clicks: 8
---

# La DFS passo per passo

<PilaDFS :passo="$clicks" />

<!--
**Cosa far notare:**
- **Passi 1–4, il tuffo:** Villaggio → Palude → Torre → Ponte → Lago. La DFS segue sempre l'ultimo nodo arrivato, quindi va sempre più lontano.
- **Passi 5–7, si torna indietro:** Lago, Miniera e Castello non hanno vicini nuovi; la pila si svuota dall'alto.
- **Passo 8:** la Foresta (1) era in pila **dal primo passo**, in fondo a tutti. Viene visitata per ultima, anche se è vicinissima al Villaggio. È il motivo per cui la DFS non trova le distanze minime.

**La pila passo per passo:** [0] → [1,2] → [1,5] → [1,7,3,4] → [1,7,3,6] → [1,7,3] → [1,7] → [1] → []

**Ordine di visita:** 0 2 5 4 6 3 7 1
-->
---
transition: slide-left
clicks: 3
archi:
  - [Villaggio, Foresta, 4]
  - [Villaggio, Palude, 15]
  - [Palude, Torre, 10]
  - [Torre, Castello, 8]
  - [Foresta, Ponte, 5]
  - [Ponte, Lago, 6]
  - [Lago, Castello, 7]
  - [Foresta, Miniera, 3]
  - [Miniera, Torre, 12]
  - [Ponte, Torre, 9]
scene:
  - {}
  - percorso: [Villaggio, Palude, Torre, Castello]
  - percorso: [Villaggio, Palude, Torre, Castello]
  - percorso: [Villaggio, Foresta, Ponte, Lago, Castello]
    colorePercorso: 'var(--accento)'
---

# La mappa, ma ora con i tempi

<div class="text-lg mb-1">
Ora conta il <b>tempo</b>, non il numero di sentieri. Qual è la strada più <b>veloce</b> per il Castello?
</div>

<Grafo :ingresso="false" :archi="$frontmatter.archi" altezza="270px"
       v-bind="$frontmatter.scene[$clicks]" />

<div class="somme">

  <div v-if="$clicks >= 1" class="riga-somma">
    <span class="nome-percorso">Villaggio → Palude → Torre → Castello</span>
    <template v-for="(t, i) in [15, 10, 8]" :key="i">
      <span v-if="i > 0" class="op" :style="{ '--i': i }">+</span>
      <span class="termine" :style="{ '--i': i }">{{ t }}</span>
    </template>
    <span class="op" :style="{ '--i': 3 }">=</span>
    <span class="totale" :style="{ '--i': 3 }">33 min</span>
  </div>

  <div v-if="$clicks === 2" class="domanda">🤔 Qualcuno trova di meglio?</div>

  <div v-if="$clicks >= 3" class="riga-somma veloce">
    <span class="nome-percorso">Villaggio → Foresta → Ponte → Lago → Castello</span>
    <template v-for="(t, i) in [4, 5, 6, 7]" :key="i">
      <span v-if="i > 0" class="op" :style="{ '--i': i }">+</span>
      <span class="termine" :style="{ '--i': i }">{{ t }}</span>
    </template>
    <span class="op" :style="{ '--i': 4 }">=</span>
    <span class="totale" :style="{ '--i': 4 }">22 min</span>
  </div>

</div>

<style>
.somme {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-top: 0.4rem;
}
.riga-somma {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  width: fit-content;
  padding: 0.4rem 0.9rem;
  border-left: 5px solid var(--buzzi);
  border-radius: 0.6rem;
  background: white;
  box-shadow: 0 6px 16px rgba(0, 46, 35, 0.12);
}
.riga-somma.veloce { border-left-color: var(--accento); }
.nome-percorso {
  min-width: 19rem;
  margin-right: 0.5rem;
  font-size: 0.8rem;
  color: var(--buzzi-medio);
}
.termine,
.op,
.totale {
  animation: entra-termine 0.3s ease-out backwards;
  animation-delay: calc(0.3s + var(--i) * 0.35s);
}
.termine {
  padding: 0.1rem 0.45rem;
  border-radius: 0.35rem;
  background: var(--buzzi-sfondo);
  color: var(--buzzi-scuro);
  font-family: ui-monospace, Menlo, monospace;
  font-weight: 700;
}
.op { color: var(--buzzi-medio); }
.totale {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--buzzi-medio);
}
.veloce .totale { color: var(--accento); }
.domanda {
  font-size: 1rem;
  color: var(--buzzi-testo);
  animation: entra-termine 0.4s ease-out;
}
@keyframes entra-termine {
  from { opacity: 0; transform: translateY(6px); }
}
</style>

<!--
**⏱ 3 minuti**

**Cosa dire:** "Prima la strada migliore era Villaggio → Palude → Torre → Castello, con 3 sentieri. Quanto ci mette?" (15 + 10 + 8 = 33 minuti). "Qualcuno trova di meglio?"

**Soluzione (3° clic):** Villaggio → Foresta → Ponte → Lago → Castello = 4 + 5 + 6 + 7 = **22 minuti**. Ha più sentieri, ma è più veloce. La palude rallenta.
-->
---
transition: slide-left
zoom: 0.9
clicks: 4
archi:
  - [Villaggio, Foresta, 4]
  - [Villaggio, Palude, 15]
  - [Palude, Torre, 10]
  - [Torre, Castello, 8]
  - [Foresta, Ponte, 5]
  - [Ponte, Lago, 6]
  - [Lago, Castello, 7]
  - [Foresta, Miniera, 3]
  - [Miniera, Torre, 12]
  - [Ponte, Torre, 9]
nomi: [Villaggio, Foresta, Palude, Miniera, Ponte, Torre, Lago, Castello]
bfs:    [0, 4, 15, 7, 9, 25, 15, 33]
giusto: [0, 4, 15, 7, 9, 18, 15, 22]
distBFS: { Villaggio: 0, Foresta: 4, Palude: 15, Miniera: 7, Ponte: 9, Torre: 25, Lago: 15, Castello: 33 }
scene:
  - {}
  - {}
  - {}
  - percorso: [Villaggio, Palude, Torre]
    colorePercorso: 'var(--accento)'
    freccia: { verso: Torre, testo: "fissata a 25!", dx: 230, dy: 40 }
  - percorso: [Villaggio, Foresta, Ponte, Torre]
    freccia: { verso: Torre, testo: "dal Ponte: 18", dx: 230, dy: 40 }
---

# La BFS sbaglia

<Grafo :ingresso="false" :archi="$frontmatter.archi" :distanze="$frontmatter.distBFS"
       altezza="250px" v-bind="$frontmatter.scene[$clicks]" />

<table class="confronto mt-3">
  <tr>
    <th></th>
    <th v-for="n in $frontmatter.nomi" :key="n">{{ n }}</th>
  </tr>
  <tr v-if="$clicks >= 1" class="riga-entra">
    <th>BFS</th>
    <td v-for="(d, i) in $frontmatter.bfs" :key="i"
        :class="{ sbagliata: $clicks >= 2 && d !== $frontmatter.giusto[i] }">{{ d }}</td>
  </tr>
  <tr v-if="$clicks >= 2" class="riga-entra">
    <th>Giusto</th>
    <td v-for="(d, i) in $frontmatter.giusto" :key="i"
        :class="{ corretta: d !== $frontmatter.bfs[i] }">{{ d }}</td>
  </tr>
</table>

<div class="mt-2 text-sm h-6">
  <div v-if="$clicks === 3" class="spiega">La BFS tocca la Torre per la prima volta dalla <b>Palude</b>: 15 + 10 = 25, e non la corregge più.</div>
  <div v-if="$clicks === 4" class="spiega">Ma passando dal <b>Ponte</b>: 4 + 5 + 9 = <b>18</b>. E da lì il Castello: 18 + 8 = 26, o dal Lago 15 + 7 = <b>22</b>.</div>
</div>

<style>
.confronto {
  width: 100%;
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 0.8rem;
}
.confronto tr { background: transparent; }
.confronto th,
.confronto td {
  padding: 0.3rem 0.4rem;
  border: none;
  border-radius: 6px;
  text-align: center;
  white-space: nowrap;
}
.confronto th {
  background: var(--buzzi-medio);
  color: white;
  font-weight: 700;
}
.confronto tr:first-child th:first-child { background: transparent; }
.confronto td {
  background: white;
  color: var(--buzzi-scuro);
  font-family: ui-monospace, Menlo, monospace;
  font-size: 0.95rem;
  font-weight: 700;
  transition: background 0.4s, color 0.4s;
}
.confronto td.sbagliata {
  background: #fbe9e3;
  color: var(--accento);
  text-decoration: line-through;
}
.confronto td.corretta {
  background: var(--ondata-1);
  color: var(--buzzi-scuro);
}
.riga-entra { animation: entra-riga 0.4s ease-out; }
.spiega {
  color: var(--buzzi-testo);
  animation: entra-riga 0.4s ease-out;
}
@keyframes entra-riga {
  from { opacity: 0; transform: translateY(6px); }
}
</style>

<!--
**⏱ 3 minuti**

**Cosa dire:** "La BFS fissa la distanza di un luogo la prima volta che lo tocca. La Torre viene toccata per prima dalla Palude, con 25 minuti, e non viene più corretta. Ma passando dal Ponte ci si arriva in 18."

**Cosa devi sapere tu:** è esattamente il motivo dei 193 errori su 300 nei test di mincammino2. La BFS funziona solo quando "primo toccato" vuol dire "più vicino", cioè quando tutti gli archi costano uguale.

**Perché la Torre viene toccata dalla Palude:** nella coda la Palude (2) viene elaborata prima del Ponte (4) e della Miniera (3), perché è a un solo sentiero dal Villaggio. Quando tocca la Torre, la segna 15 + 10 = 25. Il Ponte arriva dopo e trova la Torre già "vista".
-->
---
transition: slide-left
class: centrata
clicks: 3
---

# L'idea di Dijkstra

<div class="regola">
A ogni passo
<span v-mark="{ at: 1, color: '#c75b39', type: 'underline' }">fisso il luogo più vicino</span>
tra quelli
<span v-mark="{ at: 1, color: '#c75b39', type: 'circle' }">non ancora fissati</span>,
e da lì
<span v-mark="{ at: 2, color: '#bfe6d8', type: 'highlight' }">aggiorno i suoi vicini</span>.
</div>

<div v-click="2" class="rilassamento">
«Aggiornare un vicino se trovo di meglio» si chiama <b>rilassamento</b>
</div>

<div v-click="3" class="matita-penna">
  <div class="voce"><span class="bollo provv">18</span><span><b>a matita</b>: stima provvisoria, può ancora scendere</span></div>
  <div class="voce"><span class="bollo fisso">18</span><span><b>a penna</b>: fissata, non cambia più</span></div>
</div>

<style>
.regola {
  max-width: 44rem;
  padding: 1.4rem 2rem;
  border-left: 8px solid var(--accento);
  border-radius: 1rem;
  background: white;
  box-shadow: 0 14px 30px rgba(0, 46, 35, 0.15);
  color: var(--buzzi-scuro);
  font-size: 1.9rem;
  line-height: 1.5;
}
.rilassamento {
  margin-top: 1.2rem;
  font-size: 1rem;
  color: var(--buzzi-testo);
}
.matita-penna {
  display: flex;
  gap: 2.5rem;
  margin-top: 1.2rem;
}
.voce {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9rem;
  color: var(--buzzi-testo);
}
.bollo {
  width: 2.4rem;
  height: 2.4rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  font-weight: 700;
}
.bollo.provv { border: 3px dashed var(--accento); background: white; color: var(--accento); }
.bollo.fisso { border: 3px solid white; background: var(--accento); color: white; box-shadow: 0 0 0 2px var(--accento); }
</style>

<!--
**⏱ 3 minuti**

**Cosa dire:** "Non ci fidiamo della prima strada che troviamo. Teniamo una stima provvisoria per ogni luogo e la miglioriamo quando troviamo di meglio. Ma il luogo provvisorio più vicino di tutti non può più migliorare: lo fissiamo."

**Perché funziona:** se u è il non fissato con stima minima, qualunque altro cammino verso u deve passare per un altro non fissato, che è già almeno altrettanto lontano. Poiché i pesi sono ≥ 0, il cammino può solo allungarsi. Quindi la stima di u è definitiva.

**Pesi negativi:** Dijkstra non funziona (serve Bellman-Ford). In mincammino2 i pesi vanno da 0 a 10⁹: nessun problema, e i pesi a 0 vanno bene.

**Rilassamento:** è il termine che troveranno nei libri e nelle soluzioni.
-->
---
transition: slide-left
zoom: 0.9
clicks: 8
archi:
  - [Villaggio, Foresta, 4]
  - [Villaggio, Palude, 15]
  - [Palude, Torre, 10]
  - [Torre, Castello, 8]
  - [Foresta, Ponte, 5]
  - [Ponte, Lago, 6]
  - [Lago, Castello, 7]
  - [Foresta, Miniera, 3]
  - [Miniera, Torre, 12]
  - [Ponte, Torre, 9]
---

# Dijkstra a mano

<Dijkstra :passo="$clicks" :archi="$frontmatter.archi" />

<!--
**⏱ 6 minuti**

**Fermati al passo 4:** la Torre aveva 19 (dalla Miniera) e scende a 18 (dal Ponte). Ecco la correzione che la BFS non sapeva fare. Nella fila "in attesa" si vede la Torre scivolare in avanti.

**Passo 6:** il Castello prende 22 passando dal Lago.

**Al passo 5 qualcuno chiederà:** Palude e Lago sono pari (15). Si può fissare l'una o l'altro, il risultato finale non cambia. Il codice sceglie quello con il numero più basso, cioè la Palude (2 < 6).

**Al passo 2** il codice aggiorna prima il Ponte e poi la Miniera, perché segue l'ordine di adj[1]. L'ordine degli aggiornamenti non conta.

**Distanze finali:** Villaggio 0 · Foresta 4 · Palude 15 · Miniera 7 · Ponte 9 · Torre 18 · Lago 15 · Castello 22.
-->
---
transition: slide-left
zoom: 0.9
clicks: 7
---

# Il codice di Dijkstra, solo con i vector

<div class="grid grid-cols-[1.6fr_1fr] gap-6 items-start mt-2">

```cpp {all|1-3|6-11|9|10|13-18|17|all}{at:1}
vector<int> fissato(N, 0);
for (int i = 0; i < N; i++) D[i] = -1;      // -1 = non ancora raggiunto
D[0] = 0;

for (int passo = 0; passo < N; passo++) {
    // 1. cerco il non fissato più vicino
    int u = -1;
    for (int i = 0; i < N; i++)
        if (!fissato[i] && D[i] != -1 && (u == -1 || D[i] < D[u])) u = i;
    if (u == -1) break;                      // gli altri sono irraggiungibili
    fissato[u] = 1;

    // 2. aggiorno i vicini (rilassamento)
    for (int j = 0; j < (int)adj[u].size(); j++) {
        int v = adj[u][j];
        long long nuova = D[u] + peso[u][j];
        if (D[v] == -1 || nuova < D[v]) D[v] = nuova;
    }
}
```

<div class="text-sm">

<div v-if="$clicks === 1" class="spiega-dij">

`fissato` dice chi è già scritto **a penna**.
<br>`D[i] = -1` vuol dire **«non ancora raggiunto»**: fa da infinito, come nella BFS.

</div>

<div v-if="$clicks === 2" class="spiega-dij">

**Parte 1 · cerca il minimo** tra i non fissati.
<br>Lo sapete già fare da quando avete imparato i vector! Poi lo **fisso**.

</div>

<div v-if="$clicks === 3" class="spiega-dij">

<Definizione titolo="Attenzione">

Senza `D[i] != -1`, il -1 sembra **il più vicino di tutti** e l'algoritmo si rompe.
<br>È l'errore più probabile in laboratorio!

</Definizione>

</div>

<div v-if="$clicks === 4" class="spiega-dij">

Se non trovo nessun candidato, i nodi rimasti sono **irraggiungibili**: mi fermo.
<br>Restano a -1, che è proprio l'output richiesto.

</div>

<div v-if="$clicks === 5" class="spiega-dij">

**Parte 2 · aggiorna i vicini.**
<br>È quasi identica alla BFS!

</div>

<div v-if="$clicks === 6" class="spiega-dij">

Cambia solo la condizione:

```cpp
// BFS: mai visto?
if (dist[v] == -1)
// Dijkstra: mai visto oppure ho trovato di meglio?
if (D[v] == -1 || nuova < D[v])
```

</div>

<div v-if="$clicks === 7" class="spiega-dij">

**Quanto costa?** N passi, ognuno cerca tra N nodi: **O(N²)**.

| N | operazioni | |
|---|---|---|
| 1.000 | 10⁶ | ✅ istantaneo |
| 300.000 | 9 · 10¹⁰ | ❌ impossibile |

</div>

</div>
</div>

<style>
.spiega-dij {
  color: var(--buzzi-testo);
  animation: entra-spiega 0.4s ease-out;
}
@keyframes entra-spiega {
  from { opacity: 0; transform: translateY(8px); }
}
</style>

<!--
**⏱ 6 minuti**

**Cosa dire:** sono due pezzi: (1) "cerca il minimo", che sanno già fare da quando hanno imparato i vector; (2) "aggiorna i vicini", che è quasi identico alla BFS. Cambia solo la condizione: non più "mai visto?" ma "mai visto oppure ho trovato di meglio?".

**Cosa devi sapere tu:**
- Usiamo -1 come "infinito", come nella BFS. Così i nodi irraggiungibili restano a −1 da soli, che è proprio l'output richiesto. Il prezzo è la condizione `D[i] != -1` nella ricerca del minimo; se manca, -1 sembra "il più vicino di tutti" e l'algoritmo si rompe. È l'errore più probabile in laboratorio.
- Il `break` serve: se il minimo non esiste, tutti i nodi rimasti sono irraggiungibili.
- Costo: N passi, ognuno con una ricerca su N nodi, quindi O(N²). Con N = 1000 sono un milione di operazioni (istantaneo); con N = 300.000 sono 90 miliardi (impossibile).
-->
---
transition: slide-left
zoom: 0.9
clicks: 4
---

# Pratica 3 · Strategia di gara

<Timer :minuti="20" class="absolute top-8 right-12" />

<div class="flex items-center gap-6 mt-1">
  <a href="https://training.olinfo.it/task/mincammino2" target="_blank" class="link-problema">training.olinfo.it/task/mincammino2</a>
  <div class="obiettivo">🎯 Obiettivo: <b>70 / 100</b></div>
</div>

<!-- ===== La barra dei punti ===== -->
<div class="punti">
  <div class="barra">
    <div class="seg seg-bfs" :class="{ pieno: $clicks >= 1 }" style="--w: 40%"><span>BFS · 40</span></div>
    <div class="seg seg-dij" :class="{ pieno: $clicks >= 2 }" style="--w: 30%"><span>Dijkstra lento · +30</span></div>
    <div class="seg seg-pq"  :class="{ pieno: $clicks >= 4 }" style="--w: 30%"><span>priority_queue · +30</span></div>
    <div class="traguardo"><span>🎯 70</span></div>
  </div>
  <div class="casi">
    <span style="width: 40%">alberi e pesi tutti 1</span>
    <span style="width: 30%">N ≤ 1000</span>
    <span style="width: 30%">tutto il resto</span>
  </div>
</div>

<!-- ===== Sotto: codice e messaggi ===== -->
<div class="grid grid-cols-[1.2fr_1fr] gap-8 items-start mt-5">

<div class="trucco" :class="{ nascosto: $clicks < 3 }">

<div class="titoletto-gara">Il trucco da gara</div>

```cpp
if (N <= 1000) dijkstra_lento(...);   // giusto sempre, ma lento
else           bfs(...);              // veloce, giusto solo su alberi e pesi 1
```

</div>

<div>

<div v-if="$clicks === 2" class="messaggio avviso">

⚠️ Chi mette **solo Dijkstra** al posto della BFS fa **30**, non 70!
<br>Non è sbagliato: sui casi grandi è **troppo lento**.

</div>

<div v-if="$clicks >= 3" class="messaggio">

<Definizione titolo="Strategia di gara">

Leggete i **vincoli dei subtask** e **combinate le soluzioni parziali**: scegliete quale usare in base all'input.

</Definizione>

</div>

</div>
</div>

<div v-if="$clicks >= 4" class="messaggio mt-3 text-sm">

🚀 **Per i 100 punti:** Dijkstra con `priority_queue`, che trova il minimo senza scorrere tutti i nodi. È la sfida finale!

</div>

<style>

/* --- Link e obiettivo --- */
.link-problema {
  padding: 0.35rem 0.9rem;
  border: 2px solid var(--buzzi);
  border-radius: 999px;
  background: white;
  color: var(--buzzi) !important;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 0.9rem;
  text-decoration: none;
}
.obiettivo {
  padding: 0.35rem 1rem;
  border-radius: 999px;
  background: var(--accento);
  color: white;
  font-size: 1.1rem;
}
.obiettivo b { color: white; }

/* --- La barra dei punti --- */
.punti { margin-top: 1.4rem; }
.barra {
  position: relative;
  display: flex;
  height: 3rem;
  border: 2px dashed var(--buzzi-tenue);
  border-radius: 0.8rem;
  background: white;
  overflow: visible;
}
.seg {
  width: 0;                                   /* parte vuoto... */
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  white-space: nowrap;
  font-size: 0.85rem;
  font-weight: 700;
  transition: width 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}
.seg.pieno { width: var(--w); }               /* ...e si riempie fino a --w */
.seg span { opacity: 0; transition: opacity 0.3s 0.6s; }
.seg.pieno span { opacity: 1; }
.seg-bfs { background: var(--buzzi); color: white; border-radius: 0.6rem 0 0 0.6rem; }
.seg-dij { background: var(--ondata-2); color: var(--buzzi-scuro); }
.seg-pq  {
  background: repeating-linear-gradient(45deg, #e4e9e7, #e4e9e7 8px, #f2f5f4 8px, #f2f5f4 16px);
  color: #6b7f78;
  border-radius: 0 0.6rem 0.6rem 0;
}

/* la tacca del traguardo a 70 */
.traguardo {
  position: absolute;
  top: -0.6rem;
  bottom: -0.6rem;
  left: 70%;
  border-left: 3px solid var(--accento);
}
.traguardo span {
  position: absolute;
  top: -1.3rem;
  left: -1.4rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accento);
  white-space: nowrap;
}

.casi {
  display: flex;
  margin-top: 0.3rem;
}
.casi span {
  text-align: center;
  font-size: 0.75rem;
  color: var(--buzzi-testo);
}

/* --- Codice e messaggi --- */
.titoletto-gara {
  margin-bottom: 0.3rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--buzzi);
}
.trucco { transition: opacity 0.5s, transform 0.5s; }
.trucco.nascosto { opacity: 0; transform: translateY(10px); }

.messaggio {
  color: var(--buzzi-testo);
  animation: entra-messaggio 0.4s ease-out;
}
.messaggio.avviso {
  padding: 0.7rem 1rem;
  border-left: 5px solid var(--accento);
  border-radius: 0.7rem;
  background: #fbe9e3;
  font-size: 0.95rem;
  color: var(--buzzi-scuro);
}
@keyframes entra-messaggio {
  from { opacity: 0; transform: translateY(8px); }
}
</style>

<!--
**⏱ 20 minuti**

**Cosa dire:** "In gara non serve una soluzione perfetta: servono punti. I subtask vi dicono quali casi ci sono. Se avete due soluzioni parziali, usatele tutte e due e scegliete in base all'input."

**Cosa devi sapere tu:**
- La soluzione completa da 70 punti (BFS + Dijkstra + la scelta in base a N) è quella testata. Chi incolla solo Dijkstra al posto della BFS scende a 30: **anticipalo** (2° clic), così non pensano di aver sbagliato l'algoritmo.
- **Perché la combinazione è corretta:** i casi con N ≤ 1000 li risolve Dijkstra, che è sempre giusto. I casi grandi stanno per forza nei subtask "albero" o "pesi 1", dove la BFS è giusta.
- Questa idea ("leggo i vincoli dei subtask e combino soluzioni parziali") è forse la cosa più utile in assoluto per le territoriali. **Vale la pena dirla esplicitamente.**
- Per i 100 punti serve Dijkstra con `priority_queue`, che trova il minimo senza scorrere tutti i nodi. Lo lasciamo come sfida per la chiusura.
-->
---
transition: slide-left
zoom: 0.9
clicks: 3
nomi: [Villaggio, Foresta, Palude, Miniera, Ponte, Torre, Lago, Castello]
pq:
  - { d: 15, u: 2 }
  - { d: 15, u: 6 }
  - { d: 18, u: 5 }
  - { d: 19, u: 5, vecchia: true }
---

# La sfida dei 100 punti

<div class="grid grid-cols-[1.35fr_1fr] gap-8 items-start mt-2">

<div>

````md magic-move
```cpp
// Dijkstra lento: cerco il minimo scorrendo tutti i nodi
int u = -1;
for (int i = 0; i < N; i++)
    if (!fissato[i] && D[i] != -1 && (u == -1 || D[i] < D[u])) u = i;
```
```cpp
// Dijkstra veloce: il minimo me lo dà la priority_queue
long long d = pq.top().first;
int u = pq.top().second;
pq.pop();
if (d != D[u]) continue;     // stima vecchia: la salto
```
````

<div class="in-piu" :class="{ nascosto: $clicks < 1 }">
…e quando miglioro un vicino, in più: <code>pq.push({nuova, v});</code>
</div>

</div>

<div>

<div class="pq-box" :class="{ nascosto: $clicks < 2 }">
  <div class="titoletto-pq">la priority_queue dopo aver fissato il Ponte</div>
  <div class="uscita">↑ esce sempre la distanza più piccola</div>
  <div class="pq">
    <div
      v-for="(e, i) in $frontmatter.pq" :key="i"
      class="coppia"
      :class="{ prima: i === 0, vecchia: e.vecchia && $clicks >= 3 }"
    >
      <b>{{ e.d }}</b>
      <span>{{ e.u }} · {{ $frontmatter.nomi[e.u] }}</span>
    </div>
  </div>
</div>

<div v-if="$clicks >= 3" class="spiega-pq">

(19, Torre) è una **copia vecchia**: quando la Torre è scesa a 18 ne abbiamo inserita una nuova.
Quando uscirà, `d != D[u]` (19 ≠ 18): **la saltiamo**.

</div>

</div>
</div>

<style>
.in-piu {
  margin-top: 0.8rem;
  font-size: 0.9rem;
  color: var(--buzzi-testo);
  transition: opacity 0.5s, transform 0.5s;
}
.nascosto { opacity: 0; transform: translateY(10px); }

.pq-box { transition: opacity 0.5s, transform 0.5s; }
.titoletto-pq {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--buzzi);
}
.uscita {
  margin: 0.4rem 0 0.3rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accento);
}
.pq {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.5rem;
  border: 3px solid var(--buzzi-tenue);
  border-top: none;
  border-radius: 0 0 0.9rem 0.9rem;
}
.coppia {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.35rem 0.8rem;
  border: 2px solid var(--buzzi);
  border-radius: 0.6rem;
  background: white;
  color: var(--buzzi-scuro);
  transition: all 0.4s;
}
.coppia b {
  min-width: 2rem;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 1.1rem;
}
.coppia span { font-size: 0.85rem; }
.coppia.prima { border-color: var(--accento); background: #fbe9e3; }
.coppia.vecchia {
  border-style: dashed;
  border-color: #9bb5ad;
  background: #f2f5f4;
  color: #9bb5ad;
  text-decoration: line-through;
}
.spiega-pq {
  margin-top: 0.8rem;
  font-size: 0.9rem;
  color: var(--buzzi-testo);
  animation: entra-pq 0.4s ease-out;
}
@keyframes entra-pq {
  from { opacity: 0; transform: translateY(8px); }
}
</style>

<!--
**⏱ 4 minuti. Da mostrare, non da fare in classe.**

**Cosa dire:** "Il lento perde tempo a cercare il più vicino tra tutti i nodi, ogni volta. La priority_queue è una coda dove esce sempre per primo il più piccolo, senza cercarlo."

**Le tre cose nuove (se fanno domande):**
- `pair<long long, int>` tiene insieme (distanza, nodo). Le coppie si confrontano prima per il primo elemento, cioè la distanza: è proprio quello che ci serve.
- `greater<>` trasforma la priority_queue da "esce il più grande" (comportamento normale) a "esce il più piccolo". Senza, Dijkstra prende sempre il nodo più lontano e dà risultati sbagliati: è l'errore più comune. Testato in C++17; con compilatori vecchi scrivere `greater<pair<long long, int>>`.
- `if (d != D[u]) continue;` è il pezzo più sottile. Non si può "aggiornare" un elemento già dentro la coda, quindi quando un nodo migliora se ne inserisce una copia nuova. Le copie vecchie restano dentro e, quando escono, si riconoscono perché la loro distanza non è più quella attuale: si saltano. Questo controllo fa il lavoro del vecchio `fissato`.

**Perché è veloce:** ogni arco fa al più un inserimento, e ogni inserimento/estrazione costa log M. In totale O(M log M), circa 10 milioni di operazioni contro i 90 miliardi del lento.

**Soluzione completa da 100 punti (verificata):**
````cpp
#include <vector>
#include <queue>
using namespace std;

void mincammino(int N, int M, vector<int> X, vector<int> Y, vector<int> P, vector<long long>& D) {
    vector<vector<int>> adj(N), peso(N);
    for (int i = 0; i < M; i++) {
        adj[X[i]].push_back(Y[i]);
        peso[X[i]].push_back(P[i]);
    }

    for (int i = 0; i < N; i++) D[i] = -1;
    D[0] = 0;

    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    pq.push({0, 0});

    while (!pq.empty()) {
        long long d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        if (d != D[u]) continue;

        for (int j = 0; j < (int)adj[u].size(); j++) {
            int v = adj[u][j];
            long long nuova = d + peso[u][j];
            if (D[v] == -1 || nuova < D[v]) {
                D[v] = nuova;
                pq.push({nuova, v});
            }
        }
    }
}
````
-->
---
transition: slide-left
clicks: 5
domande:
  - { q: "I nodi partono da 0 o da 1?", h: "da 1 → adj(N + 1), oppure tolgo 1 a ogni nodo letto" }
  - { q: "Il grafo è orientato o no?", h: "orientato → una push_back · non orientato → due" }
  - { q: "Le distanze stanno in un int o serve long long?", h: "somme di pesi fino a 10⁹ → long long" }
  - { q: "Input da file o da tastiera/grader?", h: "input.txt / output.txt, oppure si consegna solo la funzione" }
  - { q: "Ho letto i subtask?", h: "posso prendere punti con una soluzione parziale?" }
---

# Checklist prima di inviare

<div class="text-lg italic opacity-80 mb-5">
Metà degli errori in gara non sono di algoritmo, ma su queste cinque cose.
</div>

<div class="checklist">
  <div
    v-for="(d, i) in $frontmatter.domande" :key="i"
    class="voce-check" :class="{ fatta: $clicks > i }"
  >
    <div class="casella"><span class="spunta">✓</span></div>
    <div>
      <div class="domanda-check">{{ d.q }}</div>
      <div class="suggerimento">{{ d.h }}</div>
    </div>
  </div>
</div>

<style>
.checklist {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  max-width: 44rem;
}
.voce-check {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.6rem 1rem;
  border-radius: 0.8rem;
  background: white;
  box-shadow: 0 6px 16px rgba(0, 46, 35, 0.10);
}
.casella {
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 3px solid var(--buzzi-tenue);
  border-radius: 0.5rem;
  transition: background 0.3s, border-color 0.3s;
}
.spunta {
  color: white;
  font-size: 1.2rem;
  font-weight: 900;
  transform: scale(0);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.domanda-check {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--buzzi-scuro);
}
.suggerimento {
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  font-size: 0.85rem;
  color: var(--buzzi);
  transition: max-height 0.4s, opacity 0.4s;
}

/* quando la voce è spuntata */
.voce-check.fatta .casella { background: var(--buzzi); border-color: var(--buzzi); }
.voce-check.fatta .spunta { transform: scale(1); }
.voce-check.fatta .suggerimento { max-height: 2rem; opacity: 1; }
</style>

<!--
**⏱ 1 minuto**

**Cosa dire:** "Metà degli errori in gara non sono di algoritmo, ma su queste cinque cose."

Ogni suggerimento richiama una slide: numerazione da 1 (trappola dei cassetti), una o due push_back (mincammino2 / Ponti), long long (D in mincammino2), input da file (Ponti), subtask (strategia dei 70 punti).
-->
---
transition: slide-left
zoom: 0.9
compiti:
  - { livello: "🟢 Base", problema: "Ponti", allena: "BFS da ogni nodo non visitato; risposta = componenti − 1. Poi rifatelo con la DFS (pila).", attenzione: "Input da file, grafo non orientato", colore: "var(--buzzi)" }
  - { livello: "🟡 Medio", problema: "Mappa antica", allena: "BFS su una griglia: le celle sono i nodi, i vicini sono le 8 direzioni.", attenzione: "Si contano le celle compresa la partenza: la distanza iniziale è 1", colore: "#e0a526" }
  - { livello: "🔴 Sfida", problema: "Sentieri bollenti", allena: "Modellare: sentiero all'ombra = peso 0, al sole = peso 1, poi Dijkstra lento (N ≤ 100).", attenzione: "Nodi da 1 a N", colore: "var(--accento)" }
  - { livello: "🔴 Sfida", problema: "mincammino2 a 100 punti", allena: "Dijkstra con priority_queue.", attenzione: "greater<>", colore: "var(--accento)" }
---

# Per casa, su tre livelli

<div class="compiti">
  <div
    v-for="(c, i) in $frontmatter.compiti" :key="i"
    class="compito" :style="{ '--colore': c.colore, '--i': i }"
  >
    <div class="livello">{{ c.livello }}</div>
    <div class="problema">{{ c.problema }}</div>
    <div class="allena">{{ c.allena }}</div>
    <div class="attenzione">⚠️ {{ c.attenzione }}</div>
  </div>
</div>

<div class="bonus">

⭐ **Bonus per chi vuole di più:** *dijkstra*. Stesso algoritmo, ma nodi da 1, input da file e fino a un milione di archi: serve la versione veloce.

</div>

<style>
.compiti {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
}
.compito {
  padding: 0.8rem 1rem;
  border-top: 6px solid var(--colore);
  border-radius: 0.8rem;
  background: white;
  box-shadow: 0 8px 20px rgba(0, 46, 35, 0.12);
  color: var(--buzzi-scuro);
  animation: entra-compito 0.5s ease-out backwards;
  animation-delay: calc(0.2s + var(--i) * 0.2s);
}
.livello {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--colore);
}
.problema {
  margin: 0.1rem 0 0.3rem;
  font-size: 1.25rem;
  font-weight: 700;
}
.allena { font-size: 0.85rem; line-height: 1.35; }
.attenzione {
  margin-top: 0.5rem;
  padding-top: 0.4rem;
  border-top: 1px solid var(--buzzi-sfondo);
  font-size: 0.75rem;
  color: var(--accento);
}
.bonus {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: var(--buzzi-testo);
  animation: entra-compito 0.5s ease-out backwards;
  animation-delay: 1.2s;
}
@keyframes entra-compito {
  from { opacity: 0; transform: translateY(14px); }
}
</style>

<!--
**⏱ 2 minuti**

Tutti i problemi sono su training.olinfo.it.
- **Ponti:** ricordare input da file e grafo non orientato (due push_back).
- **Mappa antica:** la distanza iniziale è 1, perché si conta anche la cella di partenza.
- **Sentieri bollenti:** nodi da 1 a N → adj(N + 1).
- **mincammino2 a 100:** attenzione a greater<>.
-->
---
transition: slide-left
clicks: 6
tappe:
  - { icona: "🗺️", nome: "Grafi", desc: "nodi e archi" }
  - { icona: "🗄️", nome: "Liste di adiacenza", desc: "vector di vector" }
  - { icona: "🌊", nome: "BFS", desc: "a ondate, con la coda" }
  - { icona: "📒", nome: "DFS", desc: "in profondità, con la pila" }
  - { icona: "✏️", nome: "Dijkstra", desc: "a matita e a penna" }
  - { icona: "🏆", nome: "Strategia di gara", desc: "punti, non perfezione" }
---

# Il nostro viaggio

<div class="text-lg italic opacity-80">Dal Villaggio al Castello, passando per…</div>

<div class="viaggio">
  <div class="binario">
    <div class="binario-pieno" :style="{ width: ($clicks <= 1 ? 0 : ($clicks - 1) / 5 * 100) + '%' }"></div>
  </div>
  <div class="tappe">
    <div
      v-for="(t, i) in $frontmatter.tappe" :key="i"
      class="tappa-v" :class="{ raggiunta: $clicks > i }"
    >
      <div class="pallino">{{ t.icona }}</div>
      <div class="nome-tappa">{{ t.nome }}</div>
      <div class="desc-tappa">{{ t.desc }}</div>
    </div>
  </div>
</div>

<style>
.viaggio {
  position: relative;
  margin-top: 4rem;
}
/* la linea va dal centro della prima tappa al centro dell'ultima */
.binario {
  position: absolute;
  top: 1.9rem;
  left: calc(100% / 12);
  right: calc(100% / 12);
  height: 6px;
  border-radius: 3px;
  background: var(--buzzi-tenue);
}
.binario-pieno {
  height: 100%;
  border-radius: 3px;
  background: var(--accento);
  transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}
.tappe {
  position: relative;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
}
.tappa-v {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  opacity: 0.35;
  transition: opacity 0.5s;
}
.pallino {
  width: 4rem;
  height: 4rem;
  display: grid;
  place-items: center;
  border: 4px solid var(--buzzi-tenue);
  border-radius: 50%;
  background: white;
  font-size: 1.8rem;
  transition: border-color 0.5s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.nome-tappa {
  margin-top: 0.6rem;
  font-weight: 700;
  color: var(--accento);
}
.desc-tappa {
  font-size: 0.8rem;
  color: var(--buzzi-testo);
}
.tappa-v.raggiunta { opacity: 1; }
.tappa-v.raggiunta .pallino {
  border-color: var(--accento);
  transform: scale(1.1);
}
</style>

<!--
Ripercorri la lezione in 30 secondi, una tappa per clic. Ogni tappa ha la sua immagine: le ondate del sasso nello stagno, il taccuino dell'esploratore, la matita e la penna.
-->
---
transition: fade
class: copertina
---

<img src="/logo-buzzi.png" class="h-20 mb-6 rounded-xl bg-white p-2" />

# Buon allenamento!

## Domande?

<div class="mt-6 text-lg">
Vi aspetto su <b>training.olinfo.it</b> 🚀
</div>

<div class="absolute bottom-8 left-14 right-14">
  <div class="text-xs opacity-60">
    © 2026 Matteo Gemignani. Materiale a uso esclusivamente didattico.
    Vietata la riproduzione o la diffusione per altri scopi senza autorizzazione dell'autore.
    <br>Slide realizzate con il supporto di Claude (Anthropic), assistente di intelligenza artificiale. Contenuti verificati dall'autore.
  </div>
</div>
