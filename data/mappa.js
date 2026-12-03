// Nodi nell'ordine della numerazione usata in gara:
// 0 Villaggio · 1 Foresta · 2 Palude · 3 Miniera · 4 Ponte · 5 Torre · 6 Lago · 7 Castello
export const nodiMappa = [
  { id: 'Villaggio', x: 129,  y: 309, tipo: 'partenza' },
  { id: 'Foresta',   x: 389,  y: 109 },
  { id: 'Palude',    x: 409,  y: 529 },
  { id: 'Miniera',   x: 569,  y: 309 },
  { id: 'Ponte',     x: 729,  y: 69  },
  { id: 'Torre',     x: 809,  y: 489 },
  { id: 'Lago',      x: 1009, y: 89  },
  { id: 'Castello',  x: 1109, y: 309, tipo: 'arrivo' },
]

// Archi nello stesso ordine in cui arrivano dall'input
export const archiMappa = [
  ['Villaggio', 'Foresta'],   // 0 1
  ['Villaggio', 'Palude'],    // 0 2
  ['Palude',    'Torre'],     // 2 5
  ['Torre',     'Castello'],  // 5 7
  ['Foresta',   'Ponte'],     // 1 4
  ['Ponte',     'Lago'],      // 4 6
  ['Lago',      'Castello'],  // 6 7
  ['Foresta',   'Miniera'],   // 1 3
  ['Miniera',   'Torre'],     // 3 5
  ['Ponte',     'Torre'],     // 4 5
]
// Gli stessi archi, ma con i numeri al posto dei nomi: [[0, 1], [0, 2], [2, 5], ...]
const indice = Object.fromEntries(nodiMappa.map((n, i) => [n.id, i]))
export const archiInput = archiMappa.map(([a, b]) => [indice[a], indice[b]])