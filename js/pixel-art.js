// Tiny pixel-art renderer: draws a 2D grid of palette indices onto a <canvas>,
// scaled up with crisp (non-blurred) pixels.
function renderPixelArt(container, grid, palette, pixelSize) {
  const rows = grid.length, cols = grid[0].length;
  const canvas = document.createElement("canvas");
  canvas.width = cols; canvas.height = rows;
  canvas.className = "pixel-canvas";
  canvas.style.width = (cols * pixelSize) + "px";
  canvas.style.height = (rows * pixelSize) + "px";
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const idx = grid[y][x];
      if (idx === null || idx === -1) continue;
      ctx.fillStyle = palette[idx];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  container.appendChild(canvas);
  return canvas;
}

// ---- palette shared across all pixel art (beige coffee shop tokens) ----
const P = {
  cream:"#FDF6F0", rose:"#D4A5A5", burgundy:"#8B3A3A", gold:"#C9A96E",
  dark:"#2C2C2C", beige:"#E8D5C4"
};

function grid(w, h, fillIdx) {
  return Array.from({length:h}, () => Array.from({length:w}, () => fillIdx));
}
function circleStamp(g, cx, cy, r, colorKey) {
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      if (x < 0 || y < 0 || y >= g.length || x >= g[0].length) continue;
      if (Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) <= r) g[y][x] = colorKey;
    }
  }
}
function rectStamp(g, x0, y0, w, h, colorKey) {
  for (let y = y0; y < y0 + h; y++) {
    for (let x = x0; x < x0 + w; x++) {
      if (x < 0 || y < 0 || y >= g.length || x >= g[0].length) continue;
      g[y][x] = colorKey;
    }
  }
}

/* ===================== decorative / narrative icons ===================== */

function buildCoffeeCupGrid() {
  const g = grid(16, 16, null);
  const c = "burgundy", f = "gold", s = "cream", h = "gold";
  for (let x=3;x<=12;x++){ g[3][x]=c; }
  for (let y=4;y<=11;y++){ g[y][3]=c; g[y][12]=c; }
  for (let x=4;x<=11;x++){ g[11][x]=c; }
  for (let y=5;y<=10;y++){ for (let x=4;x<=11;x++){ g[y][x]=f; } }
  g[4][4]=s; g[4][5]=s;
  for (let y=5;y<=6;y++){ g[y][13]=h; g[y][14]=h; }
  g[4][13]=h; g[7][13]=h; g[7][14]=h;
  return { g, palette:{ burgundy:P.burgundy, gold:P.gold, cream:P.cream } };
}

function buildYarnGrid() {
  const g = grid(20, 20, null);
  const cx=10, cy=10, r=8;
  circleStamp(g, cx, cy, r, "rose");
  const strands = [
    [[1,10],[19,6]], [[1,6],[19,14]], [[3,1],[17,19]], [[3,19],[17,1]], [[10,0],[10,20]]
  ];
  strands.forEach(([[x0,y0],[x1,y1]]) => {
    const steps = 24;
    for (let i=0;i<=steps;i++){
      const t = i/steps;
      const x = Math.round(x0 + (x1-x0)*t);
      const y = Math.round(y0 + (y1-y0)*t);
      const d = Math.sqrt((x-cx)**2 + ((y-cy)*1.05)**2);
      if (x>=0&&x<20&&y>=0&&y<20&&d<=r+0.5) g[y][x] = "burgundy";
    }
  });
  return { g, palette:{ rose:P.rose, burgundy:P.burgundy } };
}

function buildQuillGrid() {
  const g = grid(14, 14, null);
  for (let i=0;i<11;i++){ rectStamp(g, 11-i, 1+i, 1, 1, "burgundy"); }
  rectStamp(g, 1, 11, 3, 1, "gold");
  rectStamp(g, 0, 12, 1, 1, "gold");
  circleStamp(g, 11, 2, 1.4, "gold");
  return { g, palette:{ burgundy:P.burgundy, gold:P.gold } };
}

function buildStarGrid() {
  const g = grid(12, 12, null);
  const pts = [[6,0],[7,4],[11,5],[8,7],[9,11],[6,8],[3,11],[4,7],[1,5],[5,4]];
  for (let y=0;y<12;y++){ for (let x=0;x<12;x++){
    // simple point-in-polygon fill using ray casting
    let inside = false;
    for (let i=0,j=pts.length-1;i<pts.length;j=i++){
      const xi=pts[i][0], yi=pts[i][1], xj=pts[j][0], yj=pts[j][1];
      const intersect = ((yi>y)!==(yj>y)) && (x < (xj-xi)*(y-yi)/(yj-yi)+xi);
      if (intersect) inside = !inside;
    }
    if (inside) g[y][x] = "gold";
  }}
  return { g, palette:{ gold:P.gold } };
}

function buildSparkleGrid() {
  const g = grid(10, 10, null);
  for (let i=0;i<10;i++){ g[i][4]="gold"; g[i][5]="gold"; }
  for (let i=0;i<10;i++){ g[4][i]="gold"; g[5][i]="gold"; }
  for (let i=0;i<10;i++){ g[i][i]=null; }
  circleStamp(g, 4.5, 4.5, 1.6, "gold");
  return { g, palette:{ gold:P.gold } };
}

function buildFlowerGrid() {
  const g = grid(12, 12, null);
  const petals = [[3,3],[9,3],[3,9],[9,9],[6,2],[6,10],[2,6],[10,6]];
  petals.forEach(([px,py]) => circleStamp(g, px, py, 2, "rose"));
  circleStamp(g, 6, 6, 2, "gold");
  return { g, palette:{ rose:P.rose, gold:P.gold } };
}

function buildSunglassesGrid() {
  const g = grid(16, 8, null);
  rectStamp(g, 1, 2, 5, 4, "dark");
  rectStamp(g, 10, 2, 5, 4, "dark");
  rectStamp(g, 6, 3, 4, 1, "dark");
  rectStamp(g, 0, 2, 1, 1, "dark");
  rectStamp(g, 15, 2, 1, 1, "dark");
  return { g, palette:{ dark:P.dark } };
}

function buildScrollGrid() {
  const g = grid(14, 12, null);
  rectStamp(g, 2, 1, 10, 10, "beige");
  rectStamp(g, 1, 0, 2, 12, "gold");
  rectStamp(g, 11, 0, 2, 12, "gold");
  for (let y=3;y<=8;y+=2){ rectStamp(g, 4, y, 6, 1, "burgundy"); }
  return { g, palette:{ beige:P.beige, gold:P.gold, burgundy:P.burgundy } };
}

function buildBrainGrid() {
  const g = grid(14, 12, null);
  circleStamp(g, 5, 5, 4, "rose");
  circleStamp(g, 9, 5, 4, "rose");
  circleStamp(g, 7, 8, 3, "rose");
  circleStamp(g, 5, 5, 3, null);
  circleStamp(g, 5, 5, 2.4, "rose");
  return { g, palette:{ rose:P.rose } };
}

/* ===================== small UI icons (replace real-app emoji stand-ins) ===================== */

function buildMicGrid() {
  const g = grid(10, 14, null);
  rectStamp(g, 3, 0, 4, 7, "burgundy");
  rectStamp(g, 2, 7, 6, 1, "burgundy");
  rectStamp(g, 1, 8, 1, 2, "burgundy");
  rectStamp(g, 8, 8, 1, 2, "burgundy");
  rectStamp(g, 2, 10, 6, 1, "burgundy");
  rectStamp(g, 4, 11, 2, 2, "burgundy");
  rectStamp(g, 2, 13, 6, 1, "gold");
  return { g, palette:{ burgundy:P.burgundy, gold:P.gold } };
}

function buildBriefcaseGrid() {
  const g = grid(14, 12, null);
  rectStamp(g, 1, 4, 12, 8, "burgundy");
  rectStamp(g, 5, 1, 4, 3, "gold");
  rectStamp(g, 0, 6, 14, 2, "gold");
  return { g, palette:{ burgundy:P.burgundy, gold:P.gold } };
}

function buildPersonGrid() {
  const g = grid(10, 12, null);
  circleStamp(g, 5, 3, 2.4, "burgundy");
  rectStamp(g, 2, 6, 6, 6, "burgundy");
  return { g, palette:{ burgundy:P.burgundy } };
}

function buildPeopleGrid() {
  const g = grid(14, 12, null);
  circleStamp(g, 5, 3, 2.2, "burgundy");
  rectStamp(g, 2, 6, 6, 6, "burgundy");
  circleStamp(g, 10, 4, 1.8, "gold");
  rectStamp(g, 8, 6, 5, 6, "gold");
  return { g, palette:{ burgundy:P.burgundy, gold:P.gold } };
}

function buildFolderGrid() {
  const g = grid(14, 11, null);
  rectStamp(g, 0, 3, 14, 8, "gold");
  rectStamp(g, 0, 1, 6, 2, "gold");
  return { g, palette:{ gold:P.gold } };
}

function buildClockGrid() {
  const g = grid(12, 12, null);
  circleStamp(g, 6, 6, 5.5, "burgundy");
  circleStamp(g, 6, 6, 4.5, "cream");
  rectStamp(g, 6, 2, 1, 4, "burgundy");
  rectStamp(g, 6, 6, 3, 1, "burgundy");
  return { g, palette:{ burgundy:P.burgundy, cream:P.cream } };
}

function buildCardGrid() {
  const g = grid(14, 10, null);
  rectStamp(g, 0, 0, 14, 10, "gold");
  rectStamp(g, 2, 2, 4, 4, "cream");
  rectStamp(g, 2, 7, 10, 1, "cream");
  rectStamp(g, 7, 3, 5, 1, "cream");
  rectStamp(g, 7, 5, 5, 1, "cream");
  return { g, palette:{ gold:P.gold, cream:P.cream } };
}

function buildGearGrid() {
  const g = grid(14, 14, null);
  circleStamp(g, 7, 7, 5, "burgundy");
  circleStamp(g, 7, 7, 2.6, "cream");
  const teeth = [[7,0],[7,13],[0,7],[13,7],[2,2],[12,2],[2,12],[12,12]];
  teeth.forEach(([tx,ty]) => circleStamp(g, tx, ty, 1.6, "burgundy"));
  return { g, palette:{ burgundy:P.burgundy, cream:P.cream } };
}

function buildBellGrid() {
  const g = grid(12, 13, null);
  circleStamp(g, 6, 6, 4.5, "gold");
  rectStamp(g, 2, 6, 8, 3, "gold");
  rectStamp(g, 4, 10, 4, 1, "gold");
  circleStamp(g, 6, 11.5, 1.2, "burgundy");
  return { g, palette:{ gold:P.gold, burgundy:P.burgundy } };
}

function buildReceiptGrid() {
  const g = grid(11, 14, null);
  rectStamp(g, 0, 0, 11, 13, "cream");
  for (let y=2;y<=10;y+=2){ rectStamp(g, 2, y, 7, 1, "burgundy"); }
  for (let x=0;x<11;x+=2){ g[13][x] = "cream"; }
  return { g, palette:{ cream:P.cream, burgundy:P.burgundy } };
}

function buildChatGrid() {
  const g = grid(14, 12, null);
  rectStamp(g, 0, 0, 14, 9, "burgundy");
  rectStamp(g, 2, 9, 3, 3, "burgundy");
  rectStamp(g, 3, 3, 8, 1, "cream");
  rectStamp(g, 3, 5, 5, 1, "cream");
  return { g, palette:{ burgundy:P.burgundy, cream:P.cream } };
}

function buildLogoutGrid() {
  const g = grid(14, 12, null);
  rectStamp(g, 0, 0, 8, 12, "burgundy");
  rectStamp(g, 8, 5, 6, 1, "gold");
  const arrow = [[11,2],[12,3],[13,4],[13,5],[13,6],[13,7],[12,8],[11,9]];
  arrow.forEach(([x,y]) => { g[y][x] = "gold"; });
  return { g, palette:{ burgundy:P.burgundy, gold:P.gold } };
}

function buildThumbUpGrid() {
  const g = grid(10, 10, null);
  rectStamp(g, 0, 4, 2, 6, "burgundy");
  rectStamp(g, 2, 3, 5, 7, "gold");
  rectStamp(g, 3, 0, 2, 4, "gold");
  return { g, palette:{ burgundy:P.burgundy, gold:P.gold } };
}

function buildThumbDownGrid() {
  const g = grid(10, 10, null);
  rectStamp(g, 0, 0, 2, 6, "burgundy");
  rectStamp(g, 2, 0, 5, 7, "gold");
  rectStamp(g, 3, 6, 2, 4, "gold");
  return { g, palette:{ burgundy:P.burgundy, gold:P.gold } };
}

/* ===================== bookshelf + covers (unchanged shapes, beige palette) ===================== */

function buildBookshelfGrid() {
  const g = grid(48, 22, null);
  for (let x=0;x<48;x++){ g[0][x]="wood"; g[21][x]="wood"; }
  for (let y=0;y<22;y++){ g[y][0]="wood"; g[y][47]="wood"; }
  for (let x=0;x<48;x++){ g[11][x]="wood"; }
  const bookColors = ["burgundy","gold","rose","dark","beige"];
  let x = 2;
  let row = 0;
  while (row < 2) {
    x = 2;
    const yTop = row === 0 ? 1 : 12;
    const yBottom = row === 0 ? 10 : 20;
    while (x < 45) {
      const w = 2 + Math.floor(Math.random()*3);
      const color = bookColors[Math.floor(Math.random()*bookColors.length)];
      for (let yy=yTop; yy<=yBottom; yy++){
        for (let xx=x; xx<Math.min(x+w,45); xx++){ g[yy][xx]=color; }
      }
      x += w + 1;
    }
    row++;
  }
  return { g, palette:{ wood:P.beige, burgundy:P.burgundy, gold:P.gold, rose:P.rose, dark:P.dark, beige:P.cream } };
}

function buildMoonCoverGrid() {
  const g = grid(20,28,"dark");
  const cx=13, cy=8, r=4;
  for (let y=0;y<28;y++){ for (let x=0;x<20;x++){
    const d = Math.sqrt((x-cx)**2+(y-cy)**2);
    if (d<=r) g[y][x]="cream";
    else if (d<=r+1 && Math.random()<0.5) g[y][x]="cream";
  }}
  for (let i=0;i<18;i++){
    const x = Math.floor(Math.random()*20), y = Math.floor(Math.random()*14);
    if (g[y][x]==="dark") g[y][x]="gold";
  }
  for (let y=16;y<27;y++){ g[y][9]="burgundy"; g[y][10]="burgundy"; }
  for (let y=16;y<20;y++){ g[y][8]="burgundy"; g[y][11]="burgundy"; }
  g[15][9]="burgundy"; g[15][10]="burgundy";
  for (let x=0;x<20;x++){ g[0][x]="gold"; g[27][x]="gold"; }
  for (let y=0;y<28;y++){ g[y][0]="gold"; g[y][19]="gold"; }
  return { g, palette:{ dark:P.dark, cream:P.cream, gold:P.gold, burgundy:P.burgundy } };
}

function buildRosesCoverGrid() {
  const g = grid(20,28,"burgundy");
  for (let y=0;y<10;y++){ for (let x=0;x<20;x++){ if ((x+y)%4===0) g[y][x]="rose"; } }
  const blooms = [[4,20],[9,23],[14,21],[6,25],[16,25]];
  blooms.forEach(([bx,by])=>{
    for (let y=-2;y<=2;y++){ for (let x=-2;x<=2;x++){
      const d = Math.sqrt(x*x+y*y);
      if (d<=2 && by+y>=0 && by+y<28 && bx+x>=0 && bx+x<20) g[by+y][bx+x]= d<1 ? "gold":"rose";
    }}
  });
  for (let i=0;i<12;i++){ const x=2+i, y=13+i; if (y<28) g[y][x]="dark"; }
  for (let x=0;x<20;x++){ g[0][x]="gold"; g[27][x]="gold"; }
  for (let y=0;y<28;y++){ g[y][0]="gold"; g[y][19]="gold"; }
  return { g, palette:{ burgundy:P.burgundy, rose:P.rose, gold:P.gold, dark:P.dark } };
}

/* ===================== mounting helpers ===================== */

function paletteFor(defObj) {
  const out = {};
  Object.keys(defObj).forEach((k, i) => { out[i] = defObj[k]; });
  return out;
}
function indexGrid(g, keyOrder) {
  const map = {};
  keyOrder.forEach((k,i)=>map[k]=i);
  return g.map(row => row.map(cell => cell===null ? null : map[cell]));
}
function mountGrid(container, built, size) {
  container.innerHTML = "";
  const keys = Object.keys(built.palette);
  const idxGrid = indexGrid(built.g, keys);
  const pal = paletteFor(built.palette);
  renderPixelArt(container, idxGrid, pal, size);
}

const ICON_BUILDERS = {
  coffee: buildCoffeeCupGrid, yarn: buildYarnGrid, quill: buildQuillGrid,
  star: buildStarGrid, sparkle: buildSparkleGrid, flower: buildFlowerGrid,
  sunglasses: buildSunglassesGrid, scroll: buildScrollGrid, brain: buildBrainGrid,
  mic: buildMicGrid, briefcase: buildBriefcaseGrid, person: buildPersonGrid,
  people: buildPeopleGrid, folder: buildFolderGrid, clock: buildClockGrid,
  card: buildCardGrid, gear: buildGearGrid, bell: buildBellGrid,
  receipt: buildReceiptGrid, chat: buildChatGrid, logout: buildLogoutGrid,
  thumbUp: buildThumbUpGrid, thumbDown: buildThumbDownGrid
};

// Renders pixel-art icons into every element with class "picon" and a data-icon attribute.
// Safe to call repeatedly (e.g. after any innerHTML update that introduces new .picon spans).
function mountAllIcons(root) {
  const scope = root || document;
  scope.querySelectorAll(".picon").forEach(el => {
    if (el.dataset.mounted === "1") return;
    const name = el.dataset.icon;
    const size = Number(el.dataset.size) || 1.4;
    const builder = ICON_BUILDERS[name];
    if (!builder) return;
    mountGrid(el, builder(), size);
    el.dataset.mounted = "1";
  });
}

function mountPixelArt() {
  const jobs = [
    { id:"pixel-bookshelf", build: buildBookshelfGrid, size: 7 },
    { id:"cover-moon", build: buildMoonCoverGrid, size: 6 },
    { id:"cover-roses", build: buildRosesCoverGrid, size: 6 }
  ];
  jobs.forEach(job => {
    const el = document.getElementById(job.id);
    if (!el) return;
    mountGrid(el, job.build(), job.size);
  });
  mountAllIcons();
}

window.PixelArt = { renderPixelArt, buildCoffeeCupGrid, indexGrid, paletteFor, mountAllIcons, mountGrid, ICON_BUILDERS };
document.addEventListener("DOMContentLoaded", mountPixelArt);
