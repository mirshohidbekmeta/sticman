// SUPER DUEL ARENA v2 - 3 Rounds, 8 Arenas, Skins, Colors, Lightning & Shockwave Effects

const PLAYER_COLORS = ['#38bdf8', '#f87171', '#4ade80', '#facc15', '#c084fc', '#fb923c', '#ffffff'];
const SKINS = [
  { id: 'none', name: 'Oddiy' },
  { id: 'ninja', name: 'Ninja' },
  { id: 'crown', name: 'Qirol (Toj)' },
  { id: 'knight', name: 'Ritsar' },
  { id: 'wizard', name: 'Sehrgar' },
  { id: 'robot', name: 'Kiber Robot' }
];

const WEAPONS = [
  { id: 'random', name: 'Random', icon: '🎲', price: 0, type: 'random', dmg: 15, cd: 350, color: '#facc15' },
  { id: 'sword', name: 'Sword', icon: '⚔️', price: 0, type: 'melee', dmg: 16, cd: 320, color: '#94a3b8' },
  { id: 'hammer', name: 'Hammer', icon: '🔨', price: 0, type: 'heavy', dmg: 24, cd: 550, color: '#78716c' },
  { id: 'grapple', name: 'Grapple', icon: '🪝', price: 0, type: 'grapple', dmg: 12, cd: 500, color: '#38bdf8' },
  { id: 'gun', name: 'Gun', icon: '🔫', price: 0, type: 'ranged', dmg: 14, cd: 360, color: '#64748b' },
  { id: 'scepter', name: 'Scepter', icon: '🪄', price: 60, type: 'lightning', dmg: 20, cd: 420, color: '#c084fc' },
  { id: 'flail', name: 'Flail', icon: '⛓️', price: 60, type: 'spin', dmg: 20, cd: 450, color: '#9ca3af' },
  { id: 'soap', name: 'Soap', icon: '🧼', price: 60, type: 'slip', dmg: 10, cd: 400, color: '#f9a8d4' },
  { id: 'plasma_guns', name: 'Plasma Guns', icon: '⚡', price: 60, type: 'lightning', dmg: 19, cd: 310, color: '#22d3ee' },
  { id: 'pickaxe', name: 'Pickaxe', icon: '⛏️', price: 0, type: 'melee', dmg: 18, cd: 380, color: '#a8a29e' },
  { id: 'shuriken', name: 'Shuriken', icon: '✴️', price: 0, type: 'ranged', dmg: 13, cd: 280, color: '#cbd5e1' },
  { id: 'iron_hand', name: 'Iron Hand', icon: '🦾', price: 60, type: 'heavy', dmg: 23, cd: 480, color: '#94a3b8' },
  { id: 'paintbrush', name: 'PaintBrush', icon: '🖌️', price: 60, type: 'paint', dmg: 15, cd: 340, color: '#f472b6' },
  { id: 'battle_axe', name: 'Battle Axe', icon: '🪓', price: 60, type: 'heavy', dmg: 25, cd: 540, color: '#ef4444' },
  { id: 'arm_cannon', name: 'Arm Cannon', icon: '💥', price: 60, type: 'cannon', dmg: 26, cd: 620, color: '#fb923c' },
  { id: 'cards', name: 'Cards', icon: '🃏', price: 60, type: 'ranged', dmg: 14, cd: 270, color: '#f43f5e' },
  { id: 'staff', name: 'Staff', icon: '🔱', price: 60, type: 'lightning', dmg: 21, cd: 400, color: '#a855f7' },
  { id: 'potion', name: 'Potion', icon: '🧪', price: 0, type: 'potion', dmg: 12, cd: 500, color: '#4ade80' },
  { id: 'boots', name: 'Boots', icon: '🥾', price: 0, type: 'boots', dmg: 14, cd: 300, color: '#fbbf24' },
  { id: 'ice_cream', name: 'Ice Cream', icon: '🍦', price: 60, type: 'ice', dmg: 15, cd: 380, color: '#7dd3fc' },
  { id: 'boxing_gloves', name: 'Boxing Gloves', icon: '🥊', price: 0, type: 'melee', dmg: 17, cd: 280, color: '#ef4444' },
  { id: 'katana', name: 'Katana', icon: '🗡️', price: 60, type: 'dash_melee', dmg: 20, cd: 290, color: '#e2e8f0' },
  { id: 'guitar', name: 'Guitar', icon: '🎸', price: 60, type: 'sound', dmg: 18, cd: 420, color: '#f97316' },
  { id: 'dagger', name: 'Dagger', icon: '🔪', price: 0, type: 'melee', dmg: 13, cd: 220, color: '#cbd5e1' },
  { id: 'scythe', name: 'Scythe', icon: '🌙', price: 60, type: 'spin', dmg: 22, cd: 440, color: '#a855f7' },
  { id: 'portal_gun', name: 'Portal Gun', icon: '🌀', price: 60, type: 'portal', dmg: 15, cd: 600, color: '#38bdf8' },
  { id: 'bomb', name: 'Bomb', icon: '💣', price: 0, type: 'bomb', dmg: 26, cd: 650, color: '#f59e0b' },
  { id: 'lance', name: 'Lance', icon: '🛡️', price: 60, type: 'dash_melee', dmg: 21, cd: 400, color: '#60a5fa' },
  { id: 'axe', name: 'Axe', icon: '🪓', price: 0, type: 'heavy', dmg: 21, cd: 460, color: '#9ca3af' },
  { id: 'circular_saw', name: 'Circular Saw', icon: '⚙️', price: 60, type: 'spin', dmg: 22, cd: 360, color: '#facc15' },
  { id: 'gauntlet', name: 'Gauntlet', icon: '✊', price: 60, type: 'heavy', dmg: 24, cd: 480, color: '#eab308' },
  { id: 'shield', name: 'Shield', icon: '🔰', price: 0, type: 'shield', dmg: 12, cd: 350, color: '#3b82f6' },
  { id: 'sniper', name: 'Sniper', icon: '🎯', price: 60, type: 'sniper', dmg: 30, cd: 750, color: '#10b981' },
  { id: 'bazooka', name: 'Bazooka', icon: '🚀', price: 60, type: 'cannon', dmg: 32, cd: 800, color: '#ef4444' },
  { id: 'laser_sword', name: 'Laser Sword', icon: '🔦', price: 60, type: 'melee', dmg: 24, cd: 310, color: '#22d3ee' },
  { id: 'spear', name: 'Spear', icon: '🔱', price: 0, type: 'dash_melee', dmg: 19, cd: 360, color: '#f59e0b' }
];

// State & LocalStorage
let coins = parseInt(localStorage.getItem('sda_coins') || '50', 10);
let unlockedWeapons = JSON.parse(localStorage.getItem('sda_unlocked') || 'null');
if (!unlockedWeapons) {
  unlockedWeapons = WEAPONS.filter(w => w.price === 0).map(w => w.id);
  localStorage.setItem('sda_unlocked', JSON.stringify(unlockedWeapons));
}

let p1WeaponId = localStorage.getItem('sda_p1_weapon') || 'sword';
let p2WeaponId = localStorage.getItem('sda_p2_weapon') || 'hammer';
let p1Color = localStorage.getItem('sda_p1_color') || '#38bdf8';
let p2Color = localStorage.getItem('sda_p2_color') || '#f87171';
let p1Skin = localStorage.getItem('sda_p1_skin') || 'none';
let p2Skin = localStorage.getItem('sda_p2_skin') || 'none';

let selectedMode = '1v1';
let selectedArena = 'normal';
let soundEnabled = true;
let touchEnabled = true;

// Audio Context
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
function playBeep(freq = 300, dur = 0.08, type = 'square') {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function saveState() {
  localStorage.setItem('sda_coins', coins);
  localStorage.setItem('sda_unlocked', JSON.stringify(unlockedWeapons));
  localStorage.setItem('sda_p1_weapon', p1WeaponId);
  localStorage.setItem('sda_p2_weapon', p2WeaponId);
  localStorage.setItem('sda_p1_color', p1Color);
  localStorage.setItem('sda_p2_color', p2Color);
  localStorage.setItem('sda_p1_skin', p1Skin);
  localStorage.setItem('sda_p2_skin', p2Skin);
  document.getElementById('coin-count').textContent = coins;
  document.getElementById('shop-coin-count').textContent = coins;
}

// UI Navigation
const screens = {
  start: document.getElementById('start-screen'),
  shop: document.getElementById('shop-screen'),
  game: document.getElementById('game-screen')
};
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

document.querySelectorAll('.mode-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedMode = card.dataset.mode;
    playBeep(440, 0.05, 'sine');
  });
});
document.querySelector('.mode-card[data-mode="1v1"]').classList.add('selected');

document.querySelectorAll('.arena-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.arena-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    selectedArena = pill.dataset.arena;
    playBeep(520, 0.05, 'sine');
  });
});

// Customizer & Shop
function initCustomizers() {
  [1, 2].forEach(num => {
    const dotsWrap = document.getElementById(`p${num}-color-dots`);
    dotsWrap.innerHTML = '';
    PLAYER_COLORS.forEach(c => {
      const dot = document.createElement('div');
      dot.className = 'color-dot' + ((num === 1 ? p1Color : p2Color) === c ? ' active' : '');
      dot.style.background = c;
      dot.addEventListener('click', () => {
        if (num === 1) p1Color = c; else p2Color = c;
        saveState();
        initCustomizers();
      });
      dotsWrap.appendChild(dot);
    });

    const sel = document.getElementById(`p${num}-skin-select`);
    sel.innerHTML = '';
    SKINS.forEach(sk => {
      const opt = document.createElement('option');
      opt.value = sk.id;
      opt.textContent = sk.name;
      if ((num === 1 ? p1Skin : p2Skin) === sk.id) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.onchange = () => {
      if (num === 1) p1Skin = sel.value; else p2Skin = sel.value;
      saveState();
    };
  });
}

function renderShop() {
  initCustomizers();
  renderPlayerShop(1, 'p1-weapon-grid', 'p1-selected-name');
  renderPlayerShop(2, 'p2-weapon-grid', 'p2-selected-name');
}

function renderPlayerShop(playerNum, gridId, labelId) {
  const grid = document.getElementById(gridId);
  grid.innerHTML = '';
  const currentId = playerNum === 1 ? p1WeaponId : p2WeaponId;
  const currentW = WEAPONS.find(w => w.id === currentId) || WEAPONS[1];
  document.getElementById(labelId).textContent = currentW.name;

  WEAPONS.forEach(w => {
    const isUnlocked = unlockedWeapons.includes(w.id);
    const isSelected = currentId === w.id;
    const card = document.createElement('div');
    card.className = `weapon-card ${isUnlocked ? '' : 'locked'} ${isSelected ? 'selected' : ''}`;
    card.innerHTML = `
      <span class="w-badge">${isUnlocked ? '✅' : '🔒'}</span>
      <span class="w-icon">${w.icon}</span>
      <span class="w-name">${w.name}</span>
      <span class="w-price">${isUnlocked ? 'Ochiq' : w.price + ' 🪙'}</span>
    `;
    card.addEventListener('click', () => {
      if (isUnlocked) {
        let chosen = w.id;
        if (chosen === 'random') {
          const pool = WEAPONS.filter(x => x.id !== 'random' && unlockedWeapons.includes(x.id));
          chosen = pool[Math.floor(Math.random() * pool.length)].id;
        }
        if (playerNum === 1) p1WeaponId = chosen; else p2WeaponId = chosen;
        playBeep(600, 0.06, 'sine');
        saveState();
        renderShop();
      } else if (coins >= w.price) {
        coins -= w.price;
        unlockedWeapons.push(w.id);
        if (playerNum === 1) p1WeaponId = w.id; else p2WeaponId = w.id;
        playBeep(880, 0.12, 'triangle');
        saveState();
        renderShop();
      } else {
        playBeep(150, 0.15, 'sawtooth');
        alert('Tangalar yetarli emas! Jang qilib tanga yig\'ing.');
      }
    });
    grid.appendChild(card);
  });
}

document.getElementById('btn-open-shop').addEventListener('click', () => { renderShop(); showScreen('shop'); });
document.getElementById('btn-shop-back').addEventListener('click', () => showScreen('start'));
document.getElementById('btn-quick-play').addEventListener('click', startGame);
document.getElementById('btn-shop-play').addEventListener('click', startGame);

document.getElementById('btn-settings').addEventListener('click', () => document.getElementById('settings-modal').classList.add('active'));
document.getElementById('btn-close-settings').addEventListener('click', () => document.getElementById('settings-modal').classList.remove('active'));
document.getElementById('setting-sound').addEventListener('change', (e) => {
  soundEnabled = e.target.checked;
  document.getElementById('btn-sound-toggle').textContent = soundEnabled ? '🔊' : '🔇';
});
document.getElementById('btn-sound-toggle').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  document.getElementById('setting-sound').checked = soundEnabled;
  document.getElementById('btn-sound-toggle').textContent = soundEnabled ? '🔊' : '🔇';
});
document.getElementById('setting-touch').addEventListener('change', (e) => {
  touchEnabled = e.target.checked;
  document.getElementById('mobile-controls').style.display = touchEnabled ? 'flex' : 'none';
});

document.getElementById('btn-restart').addEventListener('click', () => {
  document.getElementById('gameover-modal').classList.remove('active');
  startGame();
});
document.getElementById('btn-to-menu').addEventListener('click', () => {
  document.getElementById('gameover-modal').classList.remove('active');
  gameRunning = false;
  showScreen('start');
});
document.getElementById('btn-pause').addEventListener('click', () => { gamePaused = !gamePaused; });

// ================= GAME ENGINE =================
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

let gameRunning = false;
let gamePaused = false;
let roundNum = 1;
let p1Wins = 0;
let p2Wins = 0;
let projectiles = [];
let particles = [];
let lightnings = [];
let shockwaves = [];
let shakeTime = 0;

const keys = {};
window.addEventListener('keydown', e => { keys[e.code] = true; });
window.addEventListener('keyup', e => { keys[e.code] = false; });

const touchState = {
  p1: { dx: 0, jump: false, atk: false },
  p2: { dx: 0, jump: false, atk: false }
};

function setupJoystick(baseId, stickId, playerKey) {
  const base = document.getElementById(baseId);
  const stick = document.getElementById(stickId);
  let activeTouchId = null;

  base.addEventListener('touchstart', e => {
    e.preventDefault();
    const t = e.changedTouches[0];
    activeTouchId = t.identifier;
    updateStick(t);
  }, { passive: false });

  base.addEventListener('touchmove', e => {
    e.preventDefault();
    for (let t of e.changedTouches) if (t.identifier === activeTouchId) updateStick(t);
  }, { passive: false });

  const resetStick = e => {
    for (let t of e.changedTouches) {
      if (t.identifier === activeTouchId) {
        activeTouchId = null;
        stick.style.transform = 'translate(0px, 0px)';
        touchState[playerKey].dx = 0;
      }
    }
  };
  base.addEventListener('touchend', resetStick);
  base.addEventListener('touchcancel', resetStick);

  function updateStick(touch) {
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = touch.clientX - cx;
    let dy = touch.clientY - cy;
    const maxR = rect.width / 2 - 16;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
    stick.style.transform = `translate(${dx}px, ${dy}px)`;
    touchState[playerKey].dx = Math.abs(dx) > 8 ? dx / maxR : 0;
  }
}
setupJoystick('p1-joystick', 'p1-stick', 'p1');
setupJoystick('p2-joystick', 'p2-stick', 'p2');

function bindTouchBtn(id, playerKey, prop) {
  const btn = document.getElementById(id);
  btn.addEventListener('touchstart', e => { e.preventDefault(); touchState[playerKey][prop] = true; }, { passive: false });
  btn.addEventListener('touchend', e => { e.preventDefault(); touchState[playerKey][prop] = false; }, { passive: false });
}
bindTouchBtn('p1-touch-jump', 'p1', 'jump');
bindTouchBtn('p1-touch-atk', 'p1', 'atk');
bindTouchBtn('p2-touch-jump', 'p2', 'jump');
bindTouchBtn('p2-touch-atk', 'p2', 'atk');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function getArenaConfig() {
  const w = canvas.width;
  const h = canvas.height;
  let platforms = [
    { x: w * 0.1, y: h * 0.78, w: w * 0.8, h: 24 },
    { x: w * 0.22, y: h * 0.56, w: w * 0.22, h: 16 },
    { x: w * 0.56, y: h * 0.56, w: w * 0.22, h: 16 }
  ];
  if (selectedArena === 'space') {
    platforms = [
      { x: w * 0.15, y: h * 0.76, w: w * 0.3, h: 20 },
      { x: w * 0.55, y: h * 0.76, w: w * 0.3, h: 20 },
      { x: w * 0.38, y: h * 0.52, w: w * 0.24, h: 16 }
    ];
  } else if (selectedArena === 'desert') {
    platforms = [
      { x: w * 0.08, y: h * 0.8, w: w * 0.84, h: 26 },
      { x: w * 0.35, y: h * 0.6, w: w * 0.3, h: 18 },
      { x: w * 0.42, y: h * 0.42, w: w * 0.16, h: 16 }
    ];
  }
  const themes = {
    normal: { bg1: '#1e3a8a', bg2: '#0f172a', plat: '#22c55e', dirt: '#854d0e', friction: 0.85, grav: 0.55 },
    sky: { bg1: '#38bdf8', bg2: '#bae6fd', plat: '#f8fafc', dirt: '#94a3b8', friction: 0.86, grav: 0.52 },
    ice: { bg1: '#0284c7', bg2: '#e0f2fe', plat: '#7dd3fc', dirt: '#38bdf8', friction: 0.96, grav: 0.55 },
    lava: { bg1: '#7f1d1d', bg2: '#450a0a', plat: '#57534e', dirt: '#292524', friction: 0.85, grav: 0.55 },
    futuristic: { bg1: '#312e81', bg2: '#090d16', plat: '#a855f7', dirt: '#1e1b4b', friction: 0.88, grav: 0.55 },
    desert: { bg1: '#d97706', bg2: '#78350f', plat: '#fbbf24', dirt: '#92400e', friction: 0.84, grav: 0.55 },
    space: { bg1: '#090d16', bg2: '#1e1b4b', plat: '#38bdf8', dirt: '#0f172a', friction: 0.9, grav: 0.38 },
    forest: { bg1: '#14532d', bg2: '#052e16', plat: '#4ade80', dirt: '#713f12', friction: 0.85, grav: 0.55 }
  };
  return { platforms, theme: themes[selectedArena] || themes.normal };
}

class Stickman {
  constructor(id, x, y, color, skin, weaponId) {
    this.id = id;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.color = color;
    this.skin = skin;
    this.hp = 100;
    this.maxHp = 100;
    this.facing = id === 1 ? 1 : -1;
    this.grounded = false;
    this.weapon = WEAPONS.find(w => w.id === weaponId) || WEAPONS[1];
    this.lastAtk = 0;
    this.atkAnim = 0;
    this.shieldActive = false;
    this.frozen = 0;
    this.walkCycle = 0;
  }

  update(platforms, theme, opponent) {
    const now = Date.now();
    const isP1 = this.id === 1;
    let moveX = 0, jump = false, atk = false;

    if (isP1) {
      if (keys['KeyA']) moveX -= 1;
      if (keys['KeyD']) moveX += 1;
      if (keys['KeyW']) jump = true;
      if (keys['KeyF'] || keys['Space']) atk = true;
      if (touchState.p1.dx !== 0) moveX = touchState.p1.dx;
      if (touchState.p1.jump) jump = true;
      if (touchState.p1.atk) atk = true;
    } else if (selectedMode === 'training' || selectedMode === 'survival') {
      const dx = opponent.x - this.x;
      if (Math.abs(dx) > 70) moveX = Math.sign(dx) * 0.72;
      if (opponent.y < this.y - 40 && this.grounded) jump = true;
      if (Math.abs(dx) < 220 && Math.random() < 0.05) atk = true;
    } else {
      if (keys['ArrowLeft']) moveX -= 1;
      if (keys['ArrowRight']) moveX += 1;
      if (keys['ArrowUp']) jump = true;
      if (keys['Enter'] || keys['ShiftRight'] || keys['ShiftLeft']) atk = true;
      if (touchState.p2.dx !== 0) moveX = touchState.p2.dx;
      if (touchState.p2.jump) jump = true;
      if (touchState.p2.atk) atk = true;
    }

    const spd = (this.weapon.type === 'boots' ? 7.2 : 5.2) * (this.frozen > 0 ? 0.5 : 1);
    if (this.frozen > 0) this.frozen--;

    if (moveX !== 0) {
      this.vx += moveX * 0.9 * (spd / 5.2);
      this.facing = moveX > 0 ? 1 : -1;
      this.walkCycle += 0.25;
    }

    this.vx *= theme.friction;
    this.vy += theme.grav;

    if (jump && this.grounded) {
      this.vy = -13.5;
      this.grounded = false;
      playBeep(260, 0.06, 'sine');
    }

    this.x += this.vx;
    this.y += this.vy;

    this.grounded = false;
    for (let p of platforms) {
      if (this.x > p.x - 12 && this.x < p.x + p.w + 12 &&
          this.y + 30 >= p.y && this.y + 30 <= p.y + p.h + 14 && this.vy >= 0) {
        this.y = p.y - 30;
        this.vy = 0;
        this.grounded = true;
      }
    }

    if (this.x < 20) { this.x = 20; this.vx = 0; }
    if (this.x > canvas.width - 20) { this.x = canvas.width - 20; this.vx = 0; }
    if (this.y > canvas.height + 60) this.hp = 0;

    if (atk && now - this.lastAtk > this.weapon.cd) {
      this.lastAtk = now;
      this.atkAnim = 12;
      this.performAttack(opponent);
    }
    if (this.atkAnim > 0) this.atkAnim--;
  }

  performAttack(opponent) {
    const w = this.weapon;
    playBeep(w.type === 'lightning' ? 780 : w.type === 'ranged' || w.type === 'sniper' ? 680 : 220, 0.08, 'square');

    if (w.type === 'potion') {
      this.hp = Math.min(this.maxHp, this.hp + 15);
      spawnParticles(this.x, this.y, '#4ade80', 14);
      return;
    }
    if (w.type === 'shield') {
      this.shieldActive = true;
      setTimeout(() => { this.shieldActive = false; }, 1200);
    }

    if (w.type === 'lightning') {
      // Chaqmoq effekti!
      const targetX = this.x + this.facing * 260;
      const hit = Math.sign(opponent.x - this.x) === this.facing && Math.abs(opponent.x - this.x) < 270 && Math.abs(opponent.y - this.y) < 70;
      const endX = hit ? opponent.x : targetX;
      const endY = hit ? opponent.y - 10 : this.y - 10;
      lightnings.push({ x1: this.x + this.facing * 20, y1: this.y - 10, x2: endX, y2: endY, color: w.color, life: 10 });
      if (hit) applyDamage(opponent, w.dmg, this.facing * 8, w.color);
      return;
    }

    if (['ranged', 'sniper', 'cannon', 'bomb', 'paint', 'ice', 'sound', 'portal', 'grapple', 'slip'].includes(w.type)) {
      const speed = w.type === 'sniper' ? 19 : w.type === 'cannon' ? 12 : 13;
      projectiles.push({
        owner: this.id,
        x: this.x + this.facing * 24,
        y: this.y - 10,
        vx: this.facing * speed,
        vy: w.type === 'bomb' ? -5 : 0,
        dmg: w.dmg,
        color: w.color,
        type: w.type,
        radius: w.type === 'cannon' || w.type === 'bomb' ? 10 : 6
      });
    } else {
      if (w.type === 'dash_melee') this.vx += this.facing * 9;
      const dist = Math.hypot(opponent.x - this.x, opponent.y - this.y);
      const reach = w.type === 'spin' ? 85 : 68;
      if (dist < reach) applyDamage(opponent, w.dmg, this.facing * (w.type === 'heavy' ? 13 : 7), w.color);
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);

    if (this.shieldActive) {
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    ctx.strokeStyle = this.frozen > 0 ? '#7dd3fc' : this.color;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';

    // Head
    ctx.beginPath();
    ctx.arc(0, -22, 10, 0, Math.PI * 2);
    ctx.stroke();

    // Skins / Kiyimlar
    if (this.skin === 'crown') {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-8, -36, 16, 6);
    } else if (this.skin === 'ninja') {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-10, -26, 20, 4);
    } else if (this.skin === 'knight') {
      ctx.strokeStyle = '#cbd5e1';
      ctx.strokeRect(-11, -33, 22, 20);
    } else if (this.skin === 'wizard') {
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.moveTo(-12, -30);
      ctx.lineTo(0, -48);
      ctx.lineTo(12, -30);
      ctx.fill();
    } else if (this.skin === 'robot') {
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(-6, -25, 12, 4);
    }

    ctx.strokeStyle = this.frozen > 0 ? '#7dd3fc' : this.color;
    // Body
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(0, 10);
    ctx.stroke();

    // Legs
    const legSwing = this.grounded ? Math.sin(this.walkCycle) * 10 : 8;
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(-8 + legSwing, 30);
    ctx.moveTo(0, 10);
    ctx.lineTo(8 - legSwing, 30);
    ctx.stroke();

    // Arms + Weapon
    const armAngle = this.atkAnim > 0 ? this.facing * 0.9 : this.facing * 0.2;
    const handX = Math.sin(armAngle) * 20;
    const handY = -6 + Math.cos(armAngle) * 6;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    ctx.font = '20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.weapon.icon, handX + this.facing * 10, handY - 4);

    ctx.restore();
  }
}

function applyDamage(target, dmg, knockX, color) {
  if (target.shieldActive) dmg = Math.floor(dmg * 0.3);
  target.hp = Math.max(0, target.hp - dmg);
  target.vx += knockX;
  target.vy -= 4;
  shakeTime = 7;
  shockwaves.push({ x: target.x, y: target.y - 10, r: 6, maxR: 45, color });
  spawnParticles(target.x, target.y - 10, color, 16);
  playBeep(140, 0.09, 'sawtooth');
}

function spawnParticles(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 9,
      vy: (Math.random() - 0.5) * 9,
      life: 24,
      color
    });
  }
}

let p1, p2;

function updateScoreDots() {
  const renderDots = (id, wins) => {
    const el = document.getElementById(id);
    el.innerHTML = '';
    for (let i = 0; i < 2; i++) {
      const d = document.createElement('div');
      d.className = 'score-dot' + (i < wins ? ' won' : '');
      el.appendChild(d);
    }
  };
  renderDots('p1-score-dots', p1Wins);
  renderDots('p2-score-dots', p2Wins);
}

function startGame() {
  showScreen('game');
  resizeCanvas();
  roundNum = 1;
  p1Wins = 0;
  p2Wins = 0;
  initRound();
  if (!gameRunning) {
    gameRunning = true;
    requestAnimationFrame(gameLoop);
  }
}

function initRound() {
  gamePaused = false;
  projectiles = [];
  particles = [];
  lightnings = [];
  shockwaves = [];
  p1 = new Stickman(1, canvas.width * 0.25, canvas.height * 0.4, p1Color, p1Skin, p1WeaponId);
  p2 = new Stickman(2, canvas.width * 0.75, canvas.height * 0.4, p2Color, p2Skin, p2WeaponId);
  document.getElementById('hud-p1-weapon').textContent = `(${p1.weapon.name})`;
  document.getElementById('hud-p2-weapon').textContent = `(${p2.weapon.name})`;
  document.getElementById('round-label').textContent = selectedMode === 'survival' ? `RAUND ${roundNum}` : `RAUND ${roundNum} / 3`;
  document.getElementById('mode-badge').textContent = selectedMode.toUpperCase();
  updateScoreDots();
}

function gameLoop() {
  if (!gameRunning) return;
  if (!gamePaused) {
    updateGame();
    drawGame();
  }
  requestAnimationFrame(gameLoop);
}

function updateGame() {
  const { platforms, theme } = getArenaConfig();
  p1.update(platforms, theme, p2);
  p2.update(platforms, theme, p1);

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const pr = projectiles[i];
    pr.x += pr.vx;
    if (pr.type === 'bomb') pr.vy += 0.35;
    pr.y += pr.vy;

    const target = pr.owner === 1 ? p2 : p1;
    const dist = Math.hypot(pr.x - target.x, pr.y - (target.y - 10));
    if (dist < 26) {
      if (pr.type === 'ice') target.frozen = 90;
      if (pr.type === 'grapple') target.vx += (pr.owner === 1 ? -10 : 10);
      applyDamage(target, pr.dmg, Math.sign(pr.vx) * 6, pr.color);
      projectiles.splice(i, 1);
      continue;
    }
    if (pr.x < 0 || pr.x > canvas.width || pr.y > canvas.height) projectiles.splice(i, 1);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life--;
    if (pt.life <= 0) particles.splice(i, 1);
  }

  for (let i = lightnings.length - 1; i >= 0; i--) {
    lightnings[i].life--;
    if (lightnings[i].life <= 0) lightnings.splice(i, 1);
  }

  for (let i = shockwaves.length - 1; i >= 0; i--) {
    shockwaves[i].r += 4;
    if (shockwaves[i].r >= shockwaves[i].maxR) shockwaves.splice(i, 1);
  }

  if (shakeTime > 0) shakeTime--;

  document.getElementById('p1-health-bar').style.width = `${p1.hp}%`;
  document.getElementById('p2-health-bar').style.width = `${p2.hp}%`;

  if (p1.hp <= 0 || p2.hp <= 0) {
    const winner = p1.hp > 0 ? 1 : 2;
    if (winner === 1) p1Wins++; else p2Wins++;
    updateScoreDots();

    if ((selectedMode === '1v1' || selectedMode === 'tournament') && p1Wins < 2 && p2Wins < 2) {
      roundNum++;
      initRound();
    } else if (selectedMode === 'survival' && winner === 1) {
      roundNum++;
      coins += 10;
      saveState();
      initRound();
    } else {
      gamePaused = true;
      coins += 20;
      saveState();
      document.getElementById('winner-title').textContent =
        winner === 1 ? "1-O'YINCHI G'ALABA QOZONDI!" : "2-O'YINCHI G'ALABA QOZONDI!";
      document.getElementById('gameover-modal').classList.add('active');
    }
  }
}

function drawGame() {
  const { platforms, theme } = getArenaConfig();
  ctx.save();
  if (shakeTime > 0) {
    ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
  }

  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, theme.bg1);
  grad.addColorStop(1, theme.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let p of platforms) {
    ctx.fillStyle = theme.dirt;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = theme.plat;
    ctx.fillRect(p.x, p.y, p.w, 6);
  }

  p1.draw();
  p2.draw();

  // Lightnings
  for (let l of lightnings) {
    ctx.strokeStyle = l.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(l.x1, l.y1);
    const steps = 6;
    for (let s = 1; s < steps; s++) {
      const lx = l.x1 + ((l.x2 - l.x1) * s) / steps;
      const ly = l.y1 + ((l.y2 - l.y1) * s) / steps + (Math.random() - 0.5) * 26;
      ctx.lineTo(lx, ly);
    }
    ctx.lineTo(l.x2, l.y2);
    ctx.stroke();
  }

  // Shockwaves
  for (let sw of shockwaves) {
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    ctx.strokeStyle = sw.color;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  for (let pr of projectiles) {
    ctx.beginPath();
    ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
    ctx.fillStyle = pr.color;
    ctx.fill();
  }

  for (let pt of particles) {
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x, pt.y, 4, 4);
  }

  ctx.restore();
}

saveState();
