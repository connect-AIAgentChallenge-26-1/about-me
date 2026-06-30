const canvas = document.querySelector("#world");
const ctx = canvas.getContext("2d");
const zoneName = document.querySelector("#zoneName");

const tileSheet = new Image();
tileSheet.src = "./assets/tiny-battle.png";

const TILE = 16;
const SHEET_COLUMNS = 18;
const WORLD_COLUMNS = 22;
const WORLD_ROWS = 15;

const links = {
  github: "https://github.com/SubJeeLee",
  portfolio: "https://junsublee.site/",
};

const keys = new Set();
const player = {
  x: 10.5,
  y: 10.3,
  targetX: 10.5,
  targetY: 10.3,
  facing: 1,
  frame: 0,
};

let dpr = 1;
let pixelSize = 42;
let worldOffsetX = 0;
let worldOffsetY = 0;
let currentPortal = null;
let lastOpenedAt = 0;
let lastOpenedKey = "";

const portals = [
  {
    key: "github",
    label: "GitHub",
    subtitle: "Code Base",
    x: 7.2,
    y: 5.2,
    radius: 1.45,
    building: 42,
    flag: 53,
  },
  {
    key: "portfolio",
    label: "Portfolio",
    subtitle: "Project Dock",
    x: 16.2,
    y: 5.4,
    radius: 1.45,
    building: 47,
    flag: 52,
  },
];

const decorations = [
  { tile: 4, x: 2, y: 2 },
  { tile: 4, x: 19, y: 2 },
  { tile: 90, x: 3, y: 11 },
  { tile: 91, x: 18, y: 11 },
  { tile: 13, x: 5, y: 3 },
  { tile: 8, x: 20, y: 8 },
  { tile: 110, x: 2, y: 7 },
  { tile: 111, x: 19, y: 7 },
];

const roads = [
  [10, 11],
  [10, 10],
  [10, 9],
  [10, 8],
  [10, 7],
  [10, 6],
  [9, 6],
  [8, 6],
  [7, 6],
  [11, 6],
  [12, 6],
  [13, 6],
  [14, 6],
  [15, 6],
  [16, 6],
];

function getGrassTile(x, y) {
  const value = (x * 17 + y * 31) % 11;
  if (value === 0) return 1;
  if (value === 1) return 2;
  if (value === 2) return 3;
  return 0;
}

function drawSprite(index, x, y, width = pixelSize, height = pixelSize) {
  const sx = (index % SHEET_COLUMNS) * TILE;
  const sy = Math.floor(index / SHEET_COLUMNS) * TILE;
  ctx.drawImage(tileSheet, sx, sy, TILE, TILE, x, y, width, height);
}

function worldToScreen(x, y) {
  return {
    x: worldOffsetX + x * pixelSize,
    y: worldOffsetY + y * pixelSize,
  };
}

function screenToWorld(x, y) {
  return {
    x: (x - worldOffsetX) / pixelSize,
    y: (y - worldOffsetY) / pixelSize,
  };
}

function drawTextPlate(text, x, y, width, color) {
  ctx.save();
  ctx.fillStyle = "#f7f3df";
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, Math.floor(pixelSize / 14));
  ctx.fillRect(x, y, width, pixelSize * 0.66);
  ctx.strokeRect(x, y, width, pixelSize * 0.66);
  ctx.fillStyle = "#152227";
  ctx.font = `${Math.max(13, Math.floor(pixelSize * 0.34))}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + width / 2, y + pixelSize * 0.34);
  ctx.restore();
}

function drawWorld(time) {
  ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
  ctx.fillStyle = "#9fd180";
  ctx.fillRect(0, 0, canvas.width / dpr, canvas.height / dpr);

  for (let y = 0; y < WORLD_ROWS; y += 1) {
    for (let x = 0; x < WORLD_COLUMNS; x += 1) {
      const screen = worldToScreen(x, y);
      drawSprite(getGrassTile(x, y), screen.x, screen.y);
    }
  }

  for (let x = 0; x < WORLD_COLUMNS; x += 1) {
    const wave = Math.sin(time * 0.0015 + x * 0.7) > 0 ? 36 : 54;
    drawSprite(wave, worldOffsetX + x * pixelSize, worldOffsetY + 12 * pixelSize);
  }

  roads.forEach(([x, y]) => {
    const screen = worldToScreen(x, y);
    drawSprite(109, screen.x, screen.y);
  });

  decorations.forEach((item, index) => {
    const screen = worldToScreen(item.x, item.y);
    const bob = Math.sin(time * 0.002 + index) * 2;
    drawSprite(item.tile, screen.x, screen.y + bob);
  });

  portals.forEach((portal) => {
    const screen = worldToScreen(portal.x, portal.y);
    const pulse = Math.sin(time * 0.004) * 0.06 + 1;
    const plateWidth = pixelSize * (window.innerWidth < 760 ? 2.9 : 3.25);
    drawTextPlate(portal.label, screen.x - plateWidth / 2 + pixelSize / 2, screen.y - pixelSize * 1.1, plateWidth, portal.key === "github" ? "#2f3b46" : "#0f7d80");
    drawSprite(portal.building, screen.x, screen.y, pixelSize * pulse, pixelSize * pulse);
    drawSprite(portal.flag, screen.x + pixelSize * 0.9, screen.y - pixelSize * 0.08, pixelSize, pixelSize);
    ctx.save();
    ctx.strokeStyle = portal.key === "github" ? "rgba(47, 59, 70, 0.55)" : "rgba(15, 125, 128, 0.55)";
    ctx.lineWidth = 3;
    ctx.setLineDash([pixelSize * 0.24, pixelSize * 0.16]);
    ctx.strokeRect(screen.x - pixelSize * 0.25, screen.y - pixelSize * 0.25, pixelSize * 1.5, pixelSize * 1.5);
    ctx.restore();
  });
}

function drawPlayer(time) {
  const screen = worldToScreen(player.x, player.y);
  const bob = Math.sin(time * 0.012) * 3;
  const spriteIndex = player.frame % 2 === 0 ? 143 : 142;

  ctx.save();
  ctx.fillStyle = "rgba(31, 37, 31, 0.24)";
  ctx.beginPath();
  ctx.ellipse(screen.x + pixelSize * 0.5, screen.y + pixelSize * 0.95, pixelSize * 0.38, pixelSize * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(screen.x + pixelSize / 2, screen.y - pixelSize * 0.12 + bob);
  ctx.scale(player.facing, 1);
  drawSprite(spriteIndex, -pixelSize * 0.5, 0, pixelSize, pixelSize);
  ctx.restore();
}

function drawOverlay(time) {
  const portal = currentPortal;
  if (!portal) return;

  const y = Math.max(92, worldOffsetY + pixelSize * 1.1 + Math.sin(time * 0.006) * 4);
  const width = Math.min(340, canvas.width / dpr - 36);
  const x = (canvas.width / dpr - width) / 2;
  ctx.save();
  ctx.fillStyle = "rgba(247, 243, 223, 0.96)";
  ctx.strokeStyle = portal.key === "github" ? "#2f3b46" : "#0f7d80";
  ctx.lineWidth = 3;
  ctx.fillRect(x, y, width, 70);
  ctx.strokeRect(x, y, width, 70);
  ctx.fillStyle = "#152227";
  ctx.font = "700 18px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.fillText(portal.subtitle, x + width / 2, y + 29);
  ctx.font = "600 13px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillStyle = "#5a685d";
  ctx.fillText(portal.label === "GitHub" ? "github.com/SubJeeLee" : "junsublee.site", x + width / 2, y + 51);
  ctx.restore();
}

function updatePlayer(delta) {
  let dx = 0;
  let dy = 0;
  if (keys.has("arrowleft") || keys.has("a")) dx -= 1;
  if (keys.has("arrowright") || keys.has("d")) dx += 1;
  if (keys.has("arrowup") || keys.has("w")) dy -= 1;
  if (keys.has("arrowdown") || keys.has("s")) dy += 1;

  if (dx !== 0 || dy !== 0) {
    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;
    player.targetX = player.x;
    player.targetY = player.y;
  } else {
    dx = player.targetX - player.x;
    dy = player.targetY - player.y;
    const distance = Math.hypot(dx, dy);
    if (distance > 0.05) {
      dx /= distance;
      dy /= distance;
    } else {
      dx = 0;
      dy = 0;
    }
  }

  if (dx !== 0 || dy !== 0) {
    const speed = 5.1;
    player.x = Math.max(1, Math.min(WORLD_COLUMNS - 2, player.x + dx * speed * delta));
    player.y = Math.max(1, Math.min(WORLD_ROWS - 3, player.y + dy * speed * delta));
    player.frame = Math.floor(Date.now() / 160);
    if (Math.abs(dx) > 0.05) player.facing = dx > 0 ? 1 : -1;
  }

  currentPortal = null;
  for (const portal of portals) {
    const distance = Math.hypot(player.x - portal.x, player.y - portal.y);
    if (distance < portal.radius) {
      currentPortal = portal;
      break;
    }
  }

  zoneName.textContent = currentPortal ? `${currentPortal.label} Base` : "Central Hub";
}

function openCurrentPortal() {
  if (!currentPortal) return;
  const now = Date.now();
  if (lastOpenedKey === currentPortal.key && now - lastOpenedAt < 1800) return;
  lastOpenedKey = currentPortal.key;
  lastOpenedAt = now;
  window.open(links[currentPortal.key], "_blank", "noreferrer");
}

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;

  if (width < 760) {
    pixelSize = Math.max(26, Math.min(30, Math.floor(width / 14)));
    worldOffsetX = Math.round((width - WORLD_COLUMNS * pixelSize) / 2);
    worldOffsetY = 300;
  } else {
    pixelSize = Math.max(32, Math.min(44, Math.floor(width / 31)));
    worldOffsetX = Math.round(width * 0.36);
    worldOffsetY = Math.round((height - WORLD_ROWS * pixelSize) / 2 + 16);
  }
}

let lastTime = 0;
function loop(time = 0) {
  const delta = Math.min((time - lastTime) / 1000 || 0, 0.05);
  lastTime = time;
  updatePlayer(delta);
  drawWorld(time);
  drawPlayer(time);
  drawOverlay(time);
  requestAnimationFrame(loop);
}

window.addEventListener("resize", resize);
window.addEventListener("keydown", (event) => {
  keys.add(event.key.toLowerCase());
  if ((event.key === "Enter" || event.key === " ") && currentPortal) {
    event.preventDefault();
    openCurrentPortal();
  }
});
window.addEventListener("keyup", (event) => {
  keys.delete(event.key.toLowerCase());
});
canvas.addEventListener("pointerdown", (event) => {
  const rect = canvas.getBoundingClientRect();
  const point = screenToWorld(event.clientX - rect.left, event.clientY - rect.top);
  player.targetX = Math.max(1, Math.min(WORLD_COLUMNS - 2, point.x));
  player.targetY = Math.max(1, Math.min(WORLD_ROWS - 3, point.y));
  if (currentPortal) openCurrentPortal();
});

function startGame() {
  resize();
  requestAnimationFrame(loop);
}

if (tileSheet.complete) {
  startGame();
} else {
  tileSheet.addEventListener("load", startGame, { once: true });
}
