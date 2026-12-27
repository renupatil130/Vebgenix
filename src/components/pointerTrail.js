import './PointerLight.css';

export function mountPointerTrail() {
  const media = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const canvas = document.createElement('canvas');
  canvas.className = 'pointer-light';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const points = Array.from({ length: 36 }, () => ({ x: 0, y: 0 }));
  let toX, toY, moved, heading, button;
  let vx = 0, vy = 0, last = 0, frame = 0;

  function start() {
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.lineCap = 'round';
    document.body.append(canvas);
    for (const point of points) {
      point.x = toX;
      point.y = toY;
    }
    vx = vy = 0;
    last = moved;
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    canvas.remove();
    heading?.style.removeProperty('--shine-x');
    button?.style.removeProperty('translate');
    heading = button = null;
  }

  // Fixed-size substeps keep the spring stable even when frames arrive late.
  function advance(dt) {
    const head = points[0];
    const drag = Math.exp(-12 * dt);
    vx = (vx + (toX - head.x) * 110 * dt) * drag;
    vy = (vy + (toY - head.y) * 110 * dt) * drag;
    head.x += vx * dt;
    head.y += vy * dt;
    for (let i = 1; i < points.length; i++) {
      const follow = 1 - Math.exp(-dt * (18 - i * 0.32));
      const point = points[i];
      point.x += (points[i - 1].x - point.x) * follow;
      point.y += (points[i - 1].y - point.y) * follow + dt * i * 0.16;
    }
  }

  function paint(time, opacity) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const light = document.documentElement.dataset.theme === 'light';
    ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
    for (let strand = -2; strand <= 2; strand++) {
      let x = points[0].x, y = points[0].y;
      for (let i = 1; i < points.length; i++) {
        const p = points[i];
        const dx = points[i - 1].x - p.x, dy = points[i - 1].y - p.y;
        const t = i / points.length;
        // Weave across the local direction of travel, including on tight turns.
        const phase = time * 0.0022 + strand * 1.65 + i * 0.43;
        const wave = Math.sin(phase) * (10 + strand * 3) * (0.28 + t) / Math.max(0.1, Math.hypot(dx, dy));
        const nextX = p.x - dy * wave, nextY = p.y + dx * wave;
        ctx.globalAlpha = opacity * (1 - t) ** 2 * (strand ? 0.53 : 0.92);
        ctx.strokeStyle = light ? '#bc4909' : (i < 9 ? '#ffd37b' : '#ff922f');
        ctx.lineWidth = (strand ? 1.1 : 2.2) * (1 - 0.8 * t);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nextX, nextY);
        ctx.stroke();
        x = nextX;
        y = nextY;
      }
    }
  }

  function draw(time) {
    const idle = Math.max(0, time - moved);
    if (idle > 4200) {
      canvas.remove();
      frame = last = 0;
      return;
    }
    const dt = Math.min(0.05, Math.max(0, time - last) / 1000);
    last = time;
    const steps = Math.ceil(dt * 120);
    for (let i = 0; i < steps; i++) advance(dt / steps);
    if (heading && idle < 1200) {
      heading.style.setProperty('--shine-x', (points[0].x - heading.getBoundingClientRect().left) + 'px');
    }
    paint(time, Math.exp(-Math.max(0, idle - 2200) / 435));
    frame = requestAnimationFrame(draw);
  }

  function move(event) {
    if (!media.matches || event.pointerType !== 'mouse' || event.buttons ||
        event.target.closest('input, textarea, select')) {
      if (last || frame) reset();
      return;
    }
    toX = event.clientX;
    toY = event.clientY;
    moved = performance.now();
    if (!last) start();
    const next = event.target.closest('section')?.querySelector('.hero-heading, .section-heading');
    if (next !== heading) heading?.style.removeProperty('--shine-x');
    heading = next;
    const target = event.target.closest('.hero-actions a, .nav-cta, a.action-solid, a.action-line');
    if (target !== button) button?.style.removeProperty('translate');
    button = target;
    if (button) {
      const rect = button.getBoundingClientRect();
      const dx = (toX - rect.left) / rect.width - 0.5;
      const dy = (toY - rect.top) / rect.height - 0.5;
      button.style.translate = dx * 10 + 'px ' + dy * 6 + 'px';
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  window.addEventListener('pointermove', move, options);
  window.addEventListener('blur', reset, options);
  window.addEventListener('scroll', reset, options);
  window.addEventListener('keydown', reset, options);
  document.documentElement.addEventListener('pointerleave', reset, options);
  window.addEventListener('resize', reset, options);
  window.addEventListener('pointercancel', reset, options);
  media.addEventListener('change', reset, options);
  return () => {
    controller.abort();
    reset();
  };
}
