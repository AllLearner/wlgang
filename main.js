const WORKS = [
  {
    title: '流体神经网络',
    desc: '基于 Stable Diffusion 生成的抽象流体艺术，模拟神经网络信号传递的视觉化表达。',
    tag: 'diffusion',
    tagLabel: 'Diffusion',
    tech: ['Stable Diffusion', 'ControlNet', 'Python'],
    year: '2026',
    draw: flowNetwork,
  },
  {
    title: '像素进化',
    desc: '使用遗传算法驱动的像素艺术生成器，每一代都在进化出更复杂的图案。',
    tag: 'generative',
    tagLabel: 'Generative',
    tech: ['Genetic Algorithm', 'Canvas API', 'WebGL'],
    year: '2025',
    draw: pixelEvolution,
  },
  {
    title: '语义星云',
    desc: '将文本语义向量映射到三维空间，形成星云般的可视化效果。',
    tag: 'nlp',
    tagLabel: 'NLP',
    tech: ['BERT', 'Three.js', 'D3.js'],
    year: '2025',
    draw: semanticNebula,
  },
  {
    title: '对抗之舞',
    desc: 'GAN 生成器与判别器博弈过程的实时可视化，展现 AI 创造力的涌现。',
    tag: 'vision',
    tagLabel: 'Vision',
    tech: ['GAN', 'PyTorch', 'WebSocket'],
    year: '2026',
    draw: adversarialDance,
  },
  {
    title: '分形梦境',
    desc: '结合 Mandelbrot 集与 AI 风格迁移，生成无限缩放的梦幻分形图像。',
    tag: 'generative',
    tagLabel: 'Generative',
    tech: ['Style Transfer', 'GLSL', 'Fractal Math'],
    year: '2025',
    draw: fractalDream,
  },
  {
    title: '声纹肖像',
    desc: '将语音特征转化为独特的视觉肖像，每个人的声音都有专属的 AI 画像。',
    tag: 'vision',
    tagLabel: 'Vision',
    tech: ['Whisper', 'CLIP', 'Canvas'],
    year: '2026',
    draw: voicePortrait,
  },
];

/* ===== CANVAS DRAWING FUNCTIONS ===== */

function flowNetwork(ctx, w, h, t) {
  ctx.fillStyle = '#0d0d18';
  ctx.fillRect(0, 0, w, h);
  const nodes = [];
  for (let i = 0; i < 30; i++) {
    nodes.push({
      x: (Math.sin(i * 1.7 + t * 0.3) * 0.4 + 0.5) * w,
      y: (Math.cos(i * 2.3 + t * 0.2) * 0.4 + 0.5) * h,
    });
  }
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const alpha = (1 - dist / 150) * 0.4;
        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }
  nodes.forEach((n, i) => {
    const pulse = Math.sin(t * 2 + i) * 0.5 + 0.5;
    const r = 3 + pulse * 3;
    const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 3);
    grad.addColorStop(0, `rgba(0, 240, 255, ${0.6 + pulse * 0.4})`);
    grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(n.x, n.y, r * 3, 0, Math.PI * 2);
    ctx.fill();
  });
}

function pixelEvolution(ctx, w, h, t) {
  ctx.fillStyle = '#0a0f0a';
  ctx.fillRect(0, 0, w, h);
  const size = 12;
  const cols = Math.ceil(w / size);
  const rows = Math.ceil(h / size);
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      const v = Math.sin(x * 0.3 + t) * Math.cos(y * 0.3 + t * 0.7) * 0.5 + 0.5;
      if (v > 0.35) {
        const hue = (v * 120 + t * 20) % 360;
        ctx.fillStyle = `hsla(${hue}, 70%, 55%, ${v * 0.8})`;
        ctx.fillRect(x * size + 1, y * size + 1, size - 2, size - 2);
      }
    }
  }
}

function semanticNebula(ctx, w, h, t) {
  ctx.fillStyle = 'rgba(10, 8, 20, 0.15)';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 80; i++) {
    const angle = t * 0.2 + i * 0.5;
    const radius = 50 + Math.sin(i * 0.7 + t * 0.3) * 80;
    const x = w / 2 + Math.cos(angle) * radius + Math.sin(i + t) * 30;
    const y = h / 2 + Math.sin(angle) * radius * 0.7 + Math.cos(i * 1.3 + t) * 20;
    const s = 2 + Math.sin(i + t) * 1.5;
    const hue = (i * 4 + t * 15) % 360;
    ctx.fillStyle = `hsla(${hue}, 80%, 65%, 0.6)`;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function adversarialDance(ctx, w, h, t) {
  ctx.fillStyle = '#0f0a14';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 2; i++) {
    const color = i === 0 ? [0, 240, 255] : [255, 45, 107];
    const offset = i === 0 ? 0 : Math.PI;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    for (let x = 0; x <= w; x += 2) {
      const y = h / 2 +
        Math.sin(x * 0.015 + t * 1.5 + offset) * 60 +
        Math.sin(x * 0.03 + t * 2.2 + offset) * 30 +
        Math.cos(x * 0.008 + t * 0.8) * 20;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${color.join(',')}, 0.7)`;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = `rgba(${color.join(',')}, 0.05)`;
    ctx.fill();
  }
}

function fractalDream(ctx, w, h, t) {
  ctx.fillStyle = '#0a0a12';
  ctx.fillRect(0, 0, w, h);
  const cx = -0.7 + Math.sin(t * 0.1) * 0.05;
  const cy = 0.27 + Math.cos(t * 0.13) * 0.03;
  const zoom = 2.5;
  const imgData = ctx.createImageData(w, h);
  const step = 3;
  for (let px = 0; px < w; px += step) {
    for (let py = 0; py < h; py += step) {
      let zx = (px - w / 2) / (w / zoom);
      let zy = (py - h / 2) / (h / zoom);
      let iter = 0;
      const maxIter = 40;
      while (zx * zx + zy * zy < 4 && iter < maxIter) {
        const tmp = zx * zx - zy * zy + cx;
        zy = 2 * zx * zy + cy;
        zx = tmp;
        iter++;
      }
      if (iter < maxIter) {
        const hue = (iter * 8 + t * 30) % 360;
        const l = 40 + iter * 1.2;
        const rgb = hslToRgb(hue / 360, 0.8, Math.min(l, 70) / 100);
        for (let dx = 0; dx < step && px + dx < w; dx++) {
          for (let dy = 0; dy < step && py + dy < h; dy++) {
            const idx = ((py + dy) * w + (px + dx)) * 4;
            imgData.data[idx] = rgb[0];
            imgData.data[idx + 1] = rgb[1];
            imgData.data[idx + 2] = rgb[2];
            imgData.data[idx + 3] = 255;
          }
        }
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

function voicePortrait(ctx, w, h, t) {
  ctx.fillStyle = '#100a14';
  ctx.fillRect(0, 0, w, h);
  const rings = 8;
  for (let r = rings; r >= 1; r--) {
    const radius = (r / rings) * Math.min(w, h) * 0.4;
    const points = 60;
    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const noise = Math.sin(angle * 3 + t + r) * 15 + Math.sin(angle * 7 + t * 1.5) * 8;
      const x = w / 2 + Math.cos(angle) * (radius + noise);
      const y = h / 2 + Math.sin(angle) * (radius + noise);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    const hue = (r * 40 + t * 20) % 360;
    ctx.strokeStyle = `hsla(${hue}, 70%, 60%, 0.6)`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = `hsla(${hue}, 70%, 50%, 0.04)`;
    ctx.fill();
  }
}

function hslToRgb(h, s, l) {
  let r, g, b;
  if (s === 0) { r = g = b = l; }
  else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

/* ===== GALLERY RENDERING ===== */

function buildGallery() {
  const grid = document.getElementById('galleryGrid');
  WORKS.forEach((work, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.style.animationDelay = `${i * 0.1}s`;
    item.innerHTML = `
      <div class="item-visual">
        <canvas data-index="${i}"></canvas>
        <span class="item-tag tag-${work.tag}">${work.tagLabel}</span>
      </div>
      <div class="item-info">
        <h3 class="item-title">${work.title}</h3>
        <p class="item-desc">${work.desc}</p>
        <div class="item-meta">
          <span>${work.year}</span>
          <span class="meta-dot"></span>
          <span>${work.tech[0]}</span>
        </div>
      </div>
    `;
    item.addEventListener('click', () => openLightbox(i));
    grid.appendChild(item);
  });
}

/* ===== LIGHTBOX ===== */

let lightboxEl = null;

function createLightbox() {
  lightboxEl = document.createElement('div');
  lightboxEl.className = 'lightbox';
  lightboxEl.innerHTML = `
    <button class="lightbox-close" aria-label="关闭">&times;</button>
    <div class="lightbox-content">
      <div class="lightbox-visual"><canvas id="lightboxCanvas"></canvas></div>
      <div class="lightbox-info">
        <h3 class="lightbox-title"></h3>
        <p class="lightbox-desc"></p>
        <div class="lightbox-tech"></div>
      </div>
    </div>
  `;
  document.body.appendChild(lightboxEl);
  lightboxEl.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });
}

let activeLightboxIndex = -1;

function openLightbox(index) {
  const work = WORKS[index];
  activeLightboxIndex = index;
  lightboxEl.querySelector('.lightbox-title').textContent = work.title;
  lightboxEl.querySelector('.lightbox-desc').textContent = work.desc;
  lightboxEl.querySelector('.lightbox-tech').innerHTML =
    work.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');
  lightboxEl.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightboxEl.classList.remove('active');
  activeLightboxIndex = -1;
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* ===== ANIMATION LOOP ===== */

const canvasMap = new Map();

function resizeCanvas(canvas) {
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { w: rect.width, h: rect.height, ctx };
}

function animate() {
  const t = performance.now() / 1000;
  document.querySelectorAll('.gallery-item canvas').forEach((canvas) => {
    const idx = parseInt(canvas.dataset.index);
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
    if (!canvasMap.has(canvas) || canvasMap.get(canvas).w !== rect.width) {
      canvasMap.set(canvas, resizeCanvas(canvas));
    }
    const { w, h, ctx } = canvasMap.get(canvas);
    WORKS[idx].draw(ctx, w, h, t);
  });

  if (activeLightboxIndex >= 0) {
    const lbCanvas = document.getElementById('lightboxCanvas');
    if (lbCanvas) {
      const rect = lbCanvas.parentElement.getBoundingClientRect();
      if (!canvasMap.has(lbCanvas) || canvasMap.get(lbCanvas).w !== rect.width) {
        canvasMap.set(lbCanvas, resizeCanvas(lbCanvas));
      }
      const { w, h, ctx } = canvasMap.get(lbCanvas);
      WORKS[activeLightboxIndex].draw(ctx, w, h, t);
    }
  }

  requestAnimationFrame(animate);
}

/* ===== SCROLL REVEAL ===== */

function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.style.animationPlayState = 'paused';
    observer.observe(item);
  });
}

/* ===== INIT ===== */

buildGallery();
createLightbox();
setupScrollReveal();
requestAnimationFrame(animate);

window.addEventListener('resize', () => canvasMap.clear());
