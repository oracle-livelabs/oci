(() => {
  'use strict';

  const canvas = document.getElementById('game');
  const context = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const elements = Object.fromEntries(['score', 'best', 'wave', 'lives', 'overlay', 'overlay-kicker', 'overlay-title', 'overlay-description', 'overlay-hint', 'start-button', 'pause-button', 'game-status', 'announcement', 'wave-announcement'].map(id => [id, document.getElementById(id)]));
  const colors = ['#a8f3cb', '#bda8ef', '#ffab72'];
  const points = [100, 150, 250];
  const keys = new Set();
  const touch = { left: new Set(), right: new Set(), fire: new Set() };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let best = 0;
  try { best = Number(localStorage.getItem('orbital-defense-best')) || 0; } catch {}
  let state = 'ready';
  let score = 0;
  let wave = 1;
  let lives = 3;
  let enemies = [];
  let bullets = [];
  let shields = [];
  let particles = [];
  let direction = 1;
  let enemyFire = 1;
  let waveDelay = 0;
  let waveBanner = 0;
  let shake = 0;
  let elapsed = 0;
  let previousTime = null;
  const player = { x: width / 2, y: height - 52, cooldown: 0, invulnerable: 0 };
  const stars = Array.from({ length: 115 }, () => ({ x: Math.random() * width, y: Math.random() * height, size: Math.random() * 1.5 + .4, speed: Math.random() * 11 + 3, alpha: Math.random() * .5 + .15 }));

  function updateHud() {
    elements.score.textContent = String(score).padStart(6, '0');
    elements.best.textContent = String(best).padStart(6, '0');
    elements.wave.textContent = String(wave).padStart(2, '0');
    elements.lives.textContent = Array.from({ length: 3 }, (_, index) => index < lives ? '▲' : '△').join(' ');
    elements.lives.setAttribute('aria-label', `${lives} lives remaining`);
  }

  function clearInput() {
    keys.clear();
    Object.values(touch).forEach(pointers => pointers.clear());
    document.querySelectorAll('.touch-controls button').forEach(button => button.classList.remove('pressed'));
  }

  function makeShields() {
    shields = [];
    [170, 375, 585, 790].forEach(center => {
      for (let row = 0; row < 7; row += 1) {
        for (let column = 0; column < 12; column += 1) {
          const trimmedCorner = row < 2 && (column < 2 - row || column > 9 + row);
          const arch = row > 3 && column > 3 && column < 8;
          if (!trimmedCorner && !arch) shields.push({ x: center - 48 + column * 8, y: 505 + row * 8, health: 2 });
        }
      }
    });
  }

  function makeWave() {
    enemies = [];
    bullets = [];
    direction = wave % 2 ? 1 : -1;
    const layout = (wave - 1) % 3;
    const columns = layout === 1 ? 9 : 10;
    for (let row = 0; row < 4; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        if (layout === 1 && Math.abs(column - 4) > row + 1) continue;
        if (layout === 2 && (column + row) % 4 === 0) continue;
        const type = row === 0 ? 2 : row === 1 ? 1 : 0;
        const offset = layout === 2 && row % 2 ? 24 : 0;
        enemies.push({ x: 180 + column * 64 + offset, y: 84 + row * 54, type, health: type === 2 ? 2 : 1, flash: 0, phase: column * .7 + row });
      }
    }
    makeShields();
    enemyFire = 1.3;
    waveDelay = 0;
    waveBanner = 2;
    elements['wave-announcement'].textContent = `WAVE ${String(wave).padStart(2, '0')}`;
    elements.announcement.textContent = `Wave ${wave}. Shields restored.`;
    updateHud();
  }

  function startGame() {
    score = 0;
    wave = 1;
    lives = 3;
    particles = [];
    shake = 0;
    player.x = width / 2;
    player.cooldown = 0;
    player.invulnerable = 1.5;
    clearInput();
    state = 'playing';
    previousTime = null;
    elements.overlay.hidden = true;
    elements['pause-button'].disabled = false;
    elements['pause-button'].innerHTML = 'Ⅱ <span>PAUSE</span>';
    elements['pause-button'].setAttribute('aria-label', 'Pause game');
    elements['game-status'].textContent = 'PERIMETER ENGAGED';
    makeWave();
    canvas.focus({ preventScroll: true });
  }

  function showOverlay(kicker, title, description, button, hint) {
    elements['overlay-kicker'].textContent = kicker;
    elements['overlay-title'].textContent = title;
    elements['overlay-description'].textContent = description;
    elements['start-button'].textContent = button;
    elements['overlay-hint'].textContent = hint;
    elements.overlay.hidden = false;
  }

  function togglePause(focusResume = true) {
    if (state !== 'playing' && state !== 'paused') return;
    clearInput();
    if (state === 'playing') {
      state = 'paused';
      showOverlay('TRANSMISSION ON HOLD', 'HOLDING POSITION.', 'Your score and ship position are held. Resume when ready.', 'RESUME MISSION ↗', 'PRESS P OR TAP RESUME');
      elements['pause-button'].innerHTML = '▶ <span>RESUME</span>';
      elements['pause-button'].setAttribute('aria-label', 'Resume game');
      elements['game-status'].textContent = 'MISSION PAUSED';
      elements.announcement.textContent = 'Mission paused. Press P or tap Resume to continue.';
      if (focusResume) elements['start-button'].focus({ preventScroll: true });
    } else {
      state = 'playing';
      previousTime = null;
      elements.overlay.hidden = true;
      elements['pause-button'].innerHTML = 'Ⅱ <span>PAUSE</span>';
      elements['pause-button'].setAttribute('aria-label', 'Pause game');
      elements['game-status'].textContent = 'PERIMETER ENGAGED';
      elements.announcement.textContent = 'Mission resumed.';
      canvas.focus({ preventScroll: true });
    }
  }

  function finishGame(invasion = false) {
    state = 'over';
    clearInput();
    elements['pause-button'].disabled = true;
    elements['wave-announcement'].textContent = '';
    elements['game-status'].textContent = 'SIGNAL LOST';
    try { localStorage.setItem('orbital-defense-best', String(best)); } catch {}
    const summary = `${score.toLocaleString()} points · Wave ${wave}. ${invasion ? 'The swarm breached the perimeter.' : 'Your interceptor fought to the last.'}`;
    showOverlay('MISSION COMPLETE / SIGNAL LOST', 'THE LINE HAS FALLEN.', summary, 'DEPLOY AGAIN ↗', 'A NEW SHIP. ANOTHER CHANCE.');
    elements.announcement.textContent = `Game over. ${summary}`;
  }

  function burst(x, y, color, count = 15) {
    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 35 + Math.random() * 130;
      particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: .3 + Math.random() * .4, color });
    }
  }

  function hitPlayer() {
    if (player.invulnerable > 0) return;
    lives -= 1;
    burst(player.x, player.y, '#ffab72', 32);
    shake = .25;
    player.invulnerable = 2;
    bullets = bullets.filter(bullet => bullet.friendly);
    updateHud();
    elements.announcement.textContent = `${lives} lives remaining.`;
    if (lives <= 0) finishGame();
  }

  function update(delta) {
    if (state === 'paused') return;
    elapsed += delta;
    stars.forEach(star => { star.y = (star.y + star.speed * delta) % height; });
    if (state !== 'playing') return;
    player.cooldown = Math.max(0, player.cooldown - delta);
    player.invulnerable = Math.max(0, player.invulnerable - delta);
    shake = Math.max(0, shake - delta);
    waveBanner = Math.max(0, waveBanner - delta);
    if (!waveBanner) elements['wave-announcement'].textContent = '';
    const move = Number(keys.has('ArrowRight') || touch.right.size > 0) - Number(keys.has('ArrowLeft') || touch.left.size > 0);
    player.x = Math.max(28, Math.min(width - 28, player.x + move * 390 * delta));
    if ((keys.has('Space') || touch.fire.size > 0) && player.cooldown <= 0) {
      bullets.push({ x: player.x, y: player.y - 24, vy: -610, vx: 0, friendly: true });
      player.cooldown = .19;
    }

    if (enemies.length) {
      const speed = 23 + (wave - 1) * 9 + Math.max(0, 40 - enemies.length) * .85;
      let descend = false;
      enemies.forEach(enemy => {
        enemy.x += direction * speed * delta;
        enemy.flash = Math.max(0, enemy.flash - delta);
        if (enemy.x > width - 36 || enemy.x < 36) descend = true;
      });
      if (descend) {
        direction *= -1;
        enemies.forEach(enemy => {
          enemy.x = Math.max(36, Math.min(width - 36, enemy.x));
          enemy.y += 22 + Math.min(wave * 2, 20);
        });
      }
      for (const enemy of enemies) {
        shields = shields.filter(cell => Math.abs(cell.x + 4 - enemy.x) > 25 || Math.abs(cell.y + 4 - enemy.y) > 21);
        if (enemy.y > player.y - 32) {
          finishGame(true);
          return;
        }
      }
      enemyFire -= delta;
      if (enemyFire <= 0) {
        const frontline = enemies.filter(enemy => !enemies.some(other => Math.abs(other.x - enemy.x) < 27 && other.y > enemy.y));
        const count = Math.min(3, 1 + Math.floor((wave - 1) / 3));
        for (let index = 0; index < count; index += 1) {
          const shooter = frontline[Math.floor(Math.random() * frontline.length)];
          if (shooter) bullets.push({ x: shooter.x, y: shooter.y + 18, vy: 175 + Math.min(wave * 17, 200), vx: shooter.type === 1 ? Math.max(-65, Math.min(65, (player.x - shooter.x) * .18)) : 0, friendly: false });
        }
        enemyFire = Math.max(.22, 1.05 - wave * .07) * (.7 + Math.random() * .6);
      }
    } else {
      waveDelay += delta;
      if (waveDelay > 1.8) {
        wave += 1;
        makeWave();
      }
    }

    for (const bullet of bullets) {
      const oldY = bullet.y;
      bullet.y += bullet.vy * delta;
      bullet.x += bullet.vx * delta;
      const lowY = Math.min(oldY, bullet.y) - 7;
      const highY = Math.max(oldY, bullet.y) + 7;
      const touched = shields.filter(cell => Math.abs(cell.x + 4 - bullet.x) < 7 && cell.y < highY && cell.y + 8 > lowY);
      const shield = bullet.friendly ? touched[touched.length - 1] : touched[0];
      if (shield) {
        bullet.dead = true;
        shields.forEach(cell => { if (Math.hypot(cell.x - shield.x, cell.y - shield.y) < 13) cell.health -= 1; });
        shields = shields.filter(cell => cell.health > 0);
        burst(bullet.x, shield.y, '#81bcab', 4);
        continue;
      }
      if (bullet.friendly) {
        const enemy = enemies.find(target => Math.abs(target.x - bullet.x) < 23 && target.y + 16 > lowY && target.y - 16 < highY);
        if (enemy) {
          bullet.dead = true;
          enemy.health -= 1;
          enemy.flash = .1;
          burst(bullet.x, enemy.y, colors[enemy.type], enemy.health <= 0 ? 18 : 6);
          if (enemy.health <= 0) {
            score += points[enemy.type];
            best = Math.max(best, score);
            enemies = enemies.filter(target => target !== enemy);
            updateHud();
          }
        }
      } else if (Math.abs(bullet.x - player.x) < 21 && player.y + 15 > lowY && player.y - 17 < highY) {
        bullet.dead = true;
        hitPlayer();
        if (state === 'over') break;
      }
    }
    bullets = bullets.filter(bullet => !bullet.dead && bullet.y > -20 && bullet.y < height + 20);
    particles.forEach(particle => { particle.x += particle.vx * delta; particle.y += particle.vy * delta; particle.life -= delta; });
    particles = particles.filter(particle => particle.life > 0);
  }

  function polygon(vertices, color) {
    context.fillStyle = color;
    context.beginPath();
    vertices.forEach(([x, y], index) => index ? context.lineTo(x, y) : context.moveTo(x, y));
    context.closePath();
    context.fill();
  }

  function drawEnemy(enemy) {
    context.save();
    context.translate(enemy.x, enemy.y + (reducedMotion ? 0 : Math.sin(elapsed * 3 + enemy.phase) * 2));
    const color = enemy.flash > 0 ? '#ffffff' : colors[enemy.type];
    context.shadowColor = color;
    context.shadowBlur = 10;
    if (enemy.type === 0) polygon([[0,-15],[11,-6],[19,-11],[15,7],[6,3],[0,11],[-6,3],[-15,7],[-19,-11],[-11,-6]], color);
    if (enemy.type === 1) polygon([[0,-16],[9,-9],[18,-8],[22,6],[12,2],[8,11],[0,5],[-8,11],[-12,2],[-22,6],[-18,-8],[-9,-9]], color);
    if (enemy.type === 2) polygon([[0,-16],[10,-12],[13,-6],[22,-4],[19,11],[10,6],[0,12],[-10,6],[-19,11],[-22,-4],[-13,-6],[-10,-12]], color);
    context.shadowBlur = 0;
    context.fillStyle = '#0a1520';
    context.fillRect(-10, -4, 7, 5);
    context.fillRect(3, -4, 7, 5);
    if (enemy.type === 2 && enemy.health === 2) {
      context.fillStyle = '#ffe4bd';
      context.fillRect(-6, -12, 12, 2);
    }
    context.restore();
  }

  function drawPlayer() {
    if (player.invulnerable > 0 && Math.floor(elapsed * 12) % 2 === 0) return;
    context.save();
    context.translate(player.x, player.y);
    const flame = reducedMotion ? 15 : 12 + Math.random() * 14;
    polygon([[-6,13],[0,13 + flame],[6,13]], '#ffab72');
    polygon([[-3,13],[0,20],[3,13]], '#fff1cb');
    context.shadowColor = '#a8f3cb';
    context.shadowBlur = 16;
    polygon([[0,-26],[8,-6],[23,9],[24,18],[8,12],[0,17],[-8,12],[-24,18],[-23,9],[-8,-6]], '#b6e6db');
    context.shadowBlur = 0;
    polygon([[0,-13],[5,4],[0,9],[-5,4]], '#193442');
    context.fillStyle = '#f1fffa';
    context.fillRect(-18, 8, 4, 4);
    context.fillRect(14, 8, 4, 4);
    context.restore();
  }

  function render() {
    context.clearRect(0, 0, width, height);
    const background = context.createRadialGradient(width * .55, height * .35, 10, width * .55, height * .35, width * .7);
    background.addColorStop(0, '#111e2c');
    background.addColorStop(1, '#070d17');
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
    stars.forEach(star => {
      context.globalAlpha = star.alpha;
      context.fillStyle = '#c9e6ef';
      context.fillRect(star.x, star.y, star.size, star.size);
    });
    context.globalAlpha = 1;
    context.strokeStyle = '#a8f3cb05';
    context.lineWidth = 1;
    for (let position = 0; position < width; position += 60) {
      context.beginPath();context.moveTo(position, 0);context.lineTo(position, height);context.stroke();
    }
    for (let position = 0; position < height; position += 60) {
      context.beginPath();context.moveTo(0, position);context.lineTo(width, position);context.stroke();
    }
    context.strokeStyle = '#a8f3cb18';
    context.setLineDash([5, 9]);
    context.beginPath();context.moveTo(25, height - 19);context.lineTo(width - 25, height - 19);context.stroke();
    context.setLineDash([]);
    context.save();
    if (shake > 0 && !reducedMotion) context.translate((Math.random() - .5) * 9, (Math.random() - .5) * 9);
    shields.forEach(cell => {
      context.fillStyle = cell.health === 2 ? '#699d91' : '#354e4a';
      context.fillRect(cell.x, cell.y, 7, 7);
      if (cell.health === 2) { context.fillStyle = '#9bceac55';context.fillRect(cell.x, cell.y, 7, 2); }
    });
    enemies.forEach(drawEnemy);
    bullets.forEach(bullet => {
      context.fillStyle = bullet.friendly ? '#d2ffe3' : '#ffae83';
      context.shadowColor = context.fillStyle;
      context.shadowBlur = 12;
      context.fillRect(bullet.x - 2, bullet.y - 7, 4, 14);
      context.shadowBlur = 0;
    });
    if (state !== 'over') drawPlayer();
    particles.forEach(particle => {
      context.globalAlpha = Math.min(1, particle.life * 2);
      context.fillStyle = particle.color;
      context.fillRect(particle.x, particle.y, 3, 3);
    });
    context.globalAlpha = 1;
    context.restore();
  }

  function frame(time) {
    const delta = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, .033);
    previousTime = time;
    update(delta);
    render();
    requestAnimationFrame(frame);
  }

  window.addEventListener('keydown', event => {
    if (['ArrowLeft', 'ArrowRight', 'Space'].includes(event.code)) {
      if (event.code === 'Space' && event.target instanceof HTMLButtonElement) return;
      event.preventDefault();
      if (state === 'playing' && (!event.repeat || keys.has(event.code))) keys.add(event.code);
    }
    if (event.code === 'KeyP' && !event.repeat) togglePause();
  });
  window.addEventListener('keyup', event => keys.delete(event.code));
  window.addEventListener('blur', () => { clearInput();if (state === 'playing') togglePause(false); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'playing') togglePause(false); });
  [['move-left', 'left'], ['move-right', 'right'], ['fire-button', 'fire']].forEach(([id, action]) => {
    const button = document.getElementById(id);
    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      if (state !== 'playing') return;
      button.setPointerCapture(event.pointerId);
      touch[action].add(event.pointerId);
      button.classList.add('pressed');
    });
    const release = event => {
      touch[action].delete(event.pointerId);
      if (!touch[action].size) button.classList.remove('pressed');
    };
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
    button.addEventListener('contextmenu', event => event.preventDefault());
  });
  elements['start-button'].addEventListener('click', () => {
    if (state === 'paused') togglePause(); else startGame();
  });
  elements['pause-button'].addEventListener('click', () => togglePause());
  document.getElementById('restart-button').addEventListener('click', startGame);
  window.addEventListener('pagehide', () => { try { localStorage.setItem('orbital-defense-best', String(best)); } catch {} });
  makeShields();
  updateHud();
  requestAnimationFrame(frame);
})();
