export const LAYOUTS = [
  { id: 'teehaus', name: 'Teehaus', layers: [{ rows: ['XXXX', 'XXXX', 'XXXX', 'XXXX'] }, { rows: ['XX', 'XX'], dx: 2, dy: 2 }] },
  { id: 'steg', name: 'Steg', layers: [{ rows: ['XXXXXX', 'XXXXXX'] }, { rows: ['XXXX'], dx: 2, dy: 1 }, { rows: ['XX'], dx: 4, dy: 1 }] },
  { id: 'kreuz', name: 'Kreuz', layers: [{ rows: ['.XX.', 'XXXX', 'XXXX', '.XX.', '.XX.'] }, { rows: ['XX', 'XX'], dx: 2, dy: 2 }, { rows: ['X'], dx: 3, dy: 3 }] },
  { id: 'raute', name: 'Raute', layers: [{ rows: ['..XX..', '.XXXX.', 'XXXXXX', '.XXXX.', '..XX..'] }, { rows: ['.XX.', 'XXXX', '.XX.'], dx: 2, dy: 2 }, { rows: ['XX'], dx: 4, dy: 4 }] },
  { id: 'bruecke', name: 'Brücke', layers: [{ rows: ['XXXXXXXX', 'XXXXXXXX', 'XX....XX', 'XX....XX'] }, { rows: ['XXXXXX', 'XXXXXX'], dx: 2, dy: 1 }, { rows: ['XXXX'], dx: 4, dy: 2 }] },
  { id: 'herz', name: 'Herz', layers: [{ rows: ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'] }, { rows: ['XX.XX', 'XXXXX', '.XXX.'], dx: 2, dy: 1 }, { rows: ['XXX'], dx: 4, dy: 3 }] },
  { id: 'pagode', name: 'Pagode', layers: [{ rows: ['XXXXXX', 'XXXXXX', 'XXXXXX', 'XXXXXX', 'XXXXXX'] }, { rows: ['XXXXX', 'XXXXX', 'XXXXX', 'XXXXX'], dx: 1, dy: 1 }, { rows: ['XXXX', 'XXXX', 'XXXX'], dx: 2, dy: 2 }, { rows: ['XXX', 'XXX'], dx: 3, dy: 3 }, { rows: ['XX'], dx: 4, dy: 4 }] },
  { id: 'tuerme', name: 'Zwei Türme', layers: [{ rows: ['XXX..XXX', 'XXX..XXX', 'XXXXXXXX', 'XXX..XXX', 'XXX..XXX'] }, { rows: ['XX....XX', 'XX....XX', 'XX....XX'], dx: 1, dy: 2 }, { rows: ['X.....X', 'X.....X'], dx: 2, dy: 3 }] },
  { id: 'ring', name: 'Ring', layers: [{ rows: ['.XXXXX.', 'XX...XX', 'X.....X', 'X.....X', 'XX...XX', '.XXXXX.'] }, { rows: ['XXXXX', 'X...X', 'X...X', 'XXXXX'], dx: 2, dy: 2 }, { rows: ['XX', 'XX'], dx: 5, dy: 4 }] },
  { id: 'faecher', name: 'Fächer', layers: [{ rows: ['XXXXXXXX', '.XXXXXX.', '..XXXX..', '...XX...', '...XX...'] }, { rows: ['XXXXXX', '.XXXX.', '..XX..'], dx: 2, dy: 1 }, { rows: ['XXXX', '.XX.'], dx: 4, dy: 2 }] },
  { id: 'lotus', name: 'Lotus', layers: [{ rows: ['...XX...', '.XXXXXX.', 'XXXXXXXX', 'XXXXXXXX', '.XXXXXX.', '...XX...'] }, { rows: ['..XX..', 'XXXXXX', 'XXXXXX', '..XX..'], dx: 2, dy: 2 }, { rows: ['XXXX', 'XXXX'], dx: 4, dy: 4 }, { rows: ['XX'], dx: 6, dy: 5 }] },
  { id: 'treppe', name: 'Treppe', layers: [{ rows: ['XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX'] }, { rows: ['XXXXXX', 'XXXXXX', 'XXXXXX'], dx: 4, dy: 2 }, { rows: ['XXXX', 'XXXX'], dx: 8, dy: 4 }, { rows: ['XX'], dx: 12, dy: 6 }] },
  { id: 'drache', name: 'Drache', layers: [{ rows: ['XX......', 'XXX.....', '.XXXX...', '..XXXXX.', '....XXXX', '.....XXX', '..XXXXXX', 'XXXXX...'] }, { rows: ['X......', 'XX.....', '.XXX...', '..XXXX.', '....XXX', '.....XX', '..XXXX.'], dx: 1, dy: 1 }] },
  { id: 'laterne', name: 'Laterne', layers: [{ rows: ['..XX..', '.XXXX.', 'XXXXXX', 'XXXXXX', 'XXXXXX', 'XXXXXX', '.XXXX.', '..XX..'] }, { rows: ['XXXX', 'XXXX', 'XXXX', 'XXXX', 'XXXX'], dx: 2, dy: 3 }, { rows: ['XX', 'XX', 'XX'], dx: 4, dy: 5 }, { rows: ['X'], dx: 5, dy: 7 }] },
  { id: 'mauer', name: 'Mauer', layers: [{ rows: ['XXXXXXXXXX', 'XXXXXXXXXX', 'XXXXXXXXXX', 'XXXXXXXXXX', 'XXXXXXXXXX'] }, { rows: ['X.X.X.X.X.', '.X.X.X.X.X', 'X.X.X.X.X.', '.X.X.X.X.X'], dy: 1 }, { rows: ['XXXXXXXX'], dx: 2, dy: 4 }] },
  { id: 'schildkroete', name: 'Schildkröte', layers: [{ rows: ['.XXXXXXXXXX.', '...XXXXXX...', '..XXXXXXXX..', 'XXXXXXXXXXXX', 'XXXXXXXXXXXX', '..XXXXXXXX..', '...XXXXXX...', '.XXXXXXXXXX.'] }, { rows: ['XXXXXX', 'XXXXXX', 'XXXXXX', 'XXXXXX', 'XXXXXX', 'XXXXXX'], dx: 6, dy: 2 }, { rows: ['XXXX', 'XXXX', 'XXXX', 'XXXX'], dx: 8, dy: 4 }, { rows: ['XX', 'XX'], dx: 10, dy: 6 }, { rows: ['X'], dx: 11, dy: 7 }] },
  { id: 'pavillon', name: 'Pavillon', layers: [{ rows: ['XXXXXXXXXX', 'XXXXXXXXXX', 'XX......XX', 'XX......XX', 'XX......XX', 'XX......XX', 'XXXXXXXXXX', 'XXXXXXXXXX'] }, { rows: ['XXXXXXXXX', 'X.......X', 'X.......X', 'X.......X', 'X.......X', 'X.......X', 'XXXXXXXXX'], dx: 1, dy: 1 }, { rows: ['XXXX', 'XXXX', 'XXXX'], dx: 6, dy: 5 }, { rows: ['XX'], dx: 8, dy: 7 }] },
  { id: 'stern', name: 'Stern', layers: [{ rows: ['...XX...', '...XX...', 'XXXXXXXX', '.XXXXXX.', '..XXXX..', '.XXXXXX.', 'XX....XX'] }, { rows: ['XXXXXX', '.XXXX.', '..XX..'], dx: 2, dy: 4 }, { rows: ['XX'], dx: 6, dy: 6 }] },
  { id: 'tanne', name: 'Tannenbaum', layers: [{ rows: ['...XX...', '..XXXX..', '.XXXXXX.', '..XXXX..', '.XXXXXX.', 'XXXXXXXX', '...XX...', '...XX...'] }, { rows: ['XX', 'XXXX', '.XX.', 'XXXX', 'XXXXXX'], dx: 4, dy: 2 }, { rows: ['XX', 'XX'], dx: 6, dy: 5 }] },
  { id: 'schneeflocke', name: 'Schneeflocke', layers: [{ rows: ['X..XX..X', '.X.XX.X.', '..XXXX..', 'XXXXXXXX', 'XXXXXXXX', '..XXXX..', '.X.XX.X.', 'X..XX..X'] }, { rows: ['XX', 'XXXX', 'XXXX', 'XX'], dx: 4, dy: 4 }, { rows: ['XX'], dx: 6, dy: 7 }] },
]

export function count(l) {
  return l.layers.reduce((n, layer) => n + layer.rows.join('').split('').filter((c) => c === 'X').length, 0)
}

export function even(l) {
  if (count(l) % 2 === 0) return l
  const top = l.layers[l.layers.length - 1]
  const r = top.rows.findLastIndex((row) => row.includes('X'))
  const c = top.rows[r].lastIndexOf('X')
  top.rows[r] = top.rows[r].slice(0, c) + '.' + top.rows[r].slice(c + 1)
  return l
}
