(function () {
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const BOARD = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', null],
    ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', null],
    ['1', '2', '3', '4', '5', '6', '7'],
    ['8', '9', '10', '11', '12', '13', '14'],
    ['15', '16', '17', '18', '19', '20', '21'],
    ['22', '23', '24', '25', '26', '27', '28'],
    ['29', '30', '31', null, null, null, null],
  ];

  const PIECES = [
    { id: 0, name: 'Rect', color: '#6366f1', cells: [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]] },
    { id: 1, name: 'P',    color: '#10b981', cells: [[0,0],[0,1],[1,0],[1,1],[2,0]] },
    { id: 2, name: 'U',    color: '#f59e0b', cells: [[0,0],[0,2],[1,0],[1,1],[1,2]] },
    { id: 3, name: 'L',    color: '#ec4899', cells: [[0,0],[1,0],[2,0],[3,0],[3,1]] },
    { id: 4, name: 'N',    color: '#06b6d4', cells: [[0,0],[1,0],[1,1],[2,1],[3,1]] },
    { id: 5, name: 'V',    color: '#8b5cf6', cells: [[0,0],[1,0],[2,0],[2,1],[2,2]] },
    { id: 6, name: 'Z',    color: '#f97316', cells: [[0,0],[0,1],[1,1],[2,1],[2,2]] },
    { id: 7, name: 'Y',    color: '#14b8a6', cells: [[0,0],[1,0],[2,0],[3,0],[1,1]] },
  ];

  function normalize(cells) {
    const minR = Math.min(...cells.map(([r]) => r));
    const minC = Math.min(...cells.map(([, c]) => c));
    return cells
      .map(([r, c]) => [r - minR, c - minC])
      .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  }

  function rotateCW(cells) {
    return normalize(cells.map(([r, c]) => [c, -r]));
  }

  function flipH(cells) {
    return normalize(cells.map(([r, c]) => [r, -c]));
  }

  function uniqueOrientations(baseCells) {
    const seen = new Set();
    const result = [];
    let cur = normalize(baseCells);
    for (let f = 0; f < 2; f++) {
      for (let rot = 0; rot < 4; rot++) {
        const key = cur.map(([r, c]) => `${r},${c}`).join(';');
        if (!seen.has(key)) {
          seen.add(key);
          result.push(cur);
        }
        cur = rotateCW(cur);
      }
      cur = flipH(cur);
    }
    return result;
  }

  const PIECE_ORIENTATIONS = PIECES.map((p) => uniqueOrientations(p.cells));

  const today = new Date();
  let targetMonth = MONTHS[today.getMonth()];
  let targetDay = String(today.getDate());
  let placed = new Map();
  let selectedId = 0;
  let currentCells = normalize(PIECES[0].cells);
  let hoverCell = null;
  const cellEls = Array.from({ length: 7 }, () => new Array(7).fill(null));

  function isTarget(r, c) {
    return BOARD[r][c] === targetMonth || BOARD[r][c] === targetDay;
  }

  function getOccupant(r, c) {
    for (const [id, coords] of placed.entries()) {
      if (coords.some(([pr, pc]) => pr === r && pc === c)) return id;
    }
    return null;
  }

  function canPlace(coords) {
    return coords.every(
      ([r, c]) =>
        r >= 0 && r < 7 && c >= 0 && c < 7 &&
        BOARD[r][c] !== null &&
        !isTarget(r, c) &&
        getOccupant(r, c) === null
    );
  }

  function getPreviewCoords(anchorCell) {
    const cell = anchorCell || hoverCell;
    if (selectedId === null || !cell) return null;
    const [hr, hc] = cell;
    const [ar, ac] = currentCells[0];
    return currentCells.map(([r, c]) => [hr + r - ar, hc + c - ac]);
  }

  function solvePuzzle() {
    const grid = Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 7 }, (_, c) => (BOARD[r][c] === null || isTarget(r, c) ? -1 : 0))
    );
    const used = new Array(PIECES.length).fill(false);
    const solution = new Map();

    function backtrack() {
      let startR = -1, startC = -1;
      outer: for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (grid[r][c] === 0) {
            startR = r;
            startC = c;
            break outer;
          }
        }
      }
      if (startR === -1) return true;

      for (let id = 0; id < PIECES.length; id++) {
        if (used[id]) continue;
        for (const orient of PIECE_ORIENTATIONS[id]) {
          const [ar, ac] = orient[0];
          const dr = startR - ar;
          const dc = startC - ac;
          let fits = true;
          for (let i = 0; i < orient.length; i++) {
            const nr = orient[i][0] + dr;
            const nc = orient[i][1] + dc;
            if (nr < 0 || nr >= 7 || nc < 0 || nc >= 7 || grid[nr][nc] !== 0) {
              fits = false;
              break;
            }
          }
          if (!fits) continue;

          const coords
