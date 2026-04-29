const WORKS = [
  {
    id: 'sft',
    title: '多语种 SFT 数据合成系统',
    desc: '基于知识蒸馏技术，构建覆盖中英法阿葡五语种的通用 SFT 数据集，支持数理答题、文本翻译、常识推理等 7 大任务类型。',
    tag: 'sft',
    tagLabel: 'SFT',
    tech: ['Knowledge Distillation', 'Multi-lingual NLP', 'Data Pipeline'],
    year: '2025-2026',
    draw: dataFlowNetwork,
  },
  {
    id: 'persona',
    title: '场景化对话数据生成引擎',
    desc: '针对人设对话场景，结合知识图谱与模板生成技术，产出高一致性、多轮次的角色扮演训练数据。',
    tag: 'generative',
    tagLabel: 'Generative',
    tech: ['Knowledge Graph', 'Persona Modeling', 'Dialogue System'],
    year: '2025',
    draw: personaGraph,
  },
  {
    id: 'dpo',
    title: 'DPO 偏好数据合成',
    desc: '使用拒绝采样技术生成高质量 DPO 训练数据，通过对比学习提升模型对齐能力。',
    tag: 'rlhf',
    tagLabel: 'RLHF',
    tech: ['Rejection Sampling', 'DPO', 'Preference Learning'],
    year: '2026',
    draw: preferenceWaves,
  },
  {
    id: 'assessment',
    title: '客观题自动生成系统',
    desc: '自动化生成单选、多选、判断题等客观题数据，覆盖多学科知识领域，用于模型能力评估与训练。',
    tag: 'assessment',
    tagLabel: 'Assessment',
    tech: ['Question Generation', 'Knowledge Base', 'Auto Evaluation'],
    year: '2025',
    draw: questionMatrix,
  },
  {
    id: 'embedding',
    title: 'Embedding 训练数据构建',
    desc: '构建高质量文本对数据集，用于训练语义向量模型，支持跨语种检索与相似度计算。',
    tag: 'embedding',
    tagLabel: 'Embedding',
    tech: ['Semantic Similarity', 'Cross-lingual', 'Contrastive Learning'],
    year: '2025-2026',
    draw: embeddingSpace,
  },
  {
    id: 'safety',
    title: '安全审核数据流水线',
    desc: '合成覆盖多类风险场景的安全审核数据，用于训练内容安全分类与过滤模型。',
    tag: 'safety',
    tagLabel: 'Safety',
    tech: ['Safety Classification', 'Risk Detection', 'Data Augmentation'],
    year: '2026',
    draw: safetyShield,
  },
];

/* ===== CANVAS DRAWING FUNCTIONS ===== */

// 1. Multi-lingual SFT: text characters from 5 languages flowing through a pipeline
function dataFlowNetwork(ctx, w, h, t) {
  ctx.fillStyle = '#0d0d18';
  ctx.fillRect(0, 0, w, h);
  const chars = ['中','英','法','ع','Pt','数','AI','文','理','知','问','答','翻','译','NLP'];
  ctx.font = `${14}px "JetBrains Mono", monospace`;

  // Pipeline lanes
  const lanes = 5;
  const laneH = h / (lanes + 1);
  const langColors = [
    'rgba(0, 240, 255, C)', // 中
    'rgba(255, 184, 0, C)', // 英
    'rgba(139, 92, 246, C)', // 法
    'rgba(255, 45, 107, C)', // 阿
    'rgba(100, 220, 100, C)', // 葡
  ];

  for (let lane = 0; lane < lanes; lane++) {
    const y = laneH * (lane + 1);
    // Lane line
    ctx.strokeStyle = `rgba(255,255,255,0.04)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();

    // Flowing characters
    for (let i = 0; i < 8; i++) {
      const speed = 40 + lane * 8;
      const x = ((t * speed + i * 60 + lane * 30) % (w + 60)) - 30;
      const charIdx = (lane * 3 + i) % chars.length;
      const alpha = 0.3 + Math.sin(t * 2 + i + lane) * 0.15;
      ctx.fillStyle = langColors[lane].replace('C', alpha.toString());
      ctx.fillText(chars[charIdx], x, y + 5);
    }
  }

  // Central convergence arrow
  const arrowX = w * 0.85;
  ctx.strokeStyle = `rgba(0, 240, 255, ${0.3 + Math.sin(t * 2) * 0.1})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(arrowX, laneH);
  ctx.lineTo(arrowX + 30, h / 2);
  ctx.lineTo(arrowX, laneH * lanes);
  ctx.stroke();
}

// 2. Persona dialogue: chat bubbles alternating with a central persona icon
function personaGraph(ctx, w, h, t) {
  ctx.fillStyle = '#0c0c14';
  ctx.fillRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;

  // Central persona circle
  const pr = 25 + Math.sin(t) * 2;
  ctx.beginPath();
  ctx.arc(cx, cy, pr, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 184, 0, 0.15)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 184, 0, 0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Persona icon (simple head)
  ctx.beginPath();
  ctx.arc(cx, cy - 6, 10, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 184, 0, 0.5)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy + 16, 16, Math.PI + 0.3, Math.PI * 2 - 0.3);
  ctx.fill();

  // Chat bubbles
  const bubbles = [
    { side: -1, y: -50, text: '你好！', delay: 0 },
    { side: 1, y: -15, text: 'Hello!', delay: 0.8 },
    { side: -1, y: 20, text: 'Bonjour', delay: 1.6 },
    { side: 1, y: 55, text: 'مرحبا', delay: 2.4 },
  ];

  ctx.font = '12px "Sora", sans-serif';
  bubbles.forEach((b) => {
    const phase = ((t * 0.5 + b.delay) % 4) / 4;
    const alpha = Math.sin(phase * Math.PI) * 0.8;
    if (alpha < 0.05) return;
    const bx = cx + b.side * (80 + Math.sin(t * 0.5 + b.delay) * 5);
    const by = cy + b.y;
    const bw = 65;
    const bh = 24;

    ctx.fillStyle = b.side < 0
      ? `rgba(0, 240, 255, ${alpha * 0.15})`
      : `rgba(255, 184, 0, ${alpha * 0.15})`;
    ctx.strokeStyle = b.side < 0
      ? `rgba(0, 240, 255, ${alpha * 0.4})`
      : `rgba(255, 184, 0, ${alpha * 0.4})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = b.side < 0
      ? `rgba(0, 240, 255, ${alpha})`
      : `rgba(255, 184, 0, ${alpha})`;
    ctx.textAlign = 'center';
    ctx.fillText(b.text, bx, by + 4);
  });
  ctx.textAlign = 'start';
}

// 3. DPO preference: two curves with score markers showing chosen vs rejected
function preferenceWaves(ctx, w, h, t) {
  ctx.fillStyle = '#0f0a14';
  ctx.fillRect(0, 0, w, h);

  const curves = [
    { label: 'Chosen', color: [0, 240, 255], yBase: h * 0.35, amp: 30 },
    { label: 'Rejected', color: [255, 45, 107], yBase: h * 0.65, amp: 25 },
  ];

  ctx.font = '11px "JetBrains Mono", monospace';
  curves.forEach((curve, idx) => {
    // Curve line
    ctx.beginPath();
    ctx.moveTo(0, curve.yBase);
    for (let x = 0; x <= w; x += 3) {
      const y = curve.yBase +
        Math.sin(x * 0.02 + t * 1.2 + idx * Math.PI) * curve.amp +
        Math.sin(x * 0.04 + t * 0.8) * 10;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${curve.color.join(',')}, 0.7)`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Score markers
    for (let i = 0; i < 4; i++) {
      const mx = w * (0.2 + i * 0.2);
      const my = curve.yBase +
        Math.sin(mx * 0.02 + t * 1.2 + idx * Math.PI) * curve.amp +
        Math.sin(mx * 0.04 + t * 0.8) * 10;
      const score = idx === 0 ? (0.75 + i * 0.05).toFixed(2) : (0.35 - i * 0.05).toFixed(2);

      ctx.fillStyle = `rgba(${curve.color.join(',')}, 0.3)`;
      ctx.beginPath();
      ctx.arc(mx, my, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(${curve.color.join(',')}, 0.6)`;
      ctx.fillText(score, mx - 12, my - 10);
    }

    // Label
    ctx.fillStyle = `rgba(${curve.color.join(',')}, 0.8)`;
    ctx.fillText(curve.label, 10, curve.yBase - 40);
  });
}

// 4. Question matrix: multiple choice options with A/B/C/D labels and check marks
function questionMatrix(ctx, w, h, t) {
  ctx.fillStyle = '#0a0a12';
  ctx.fillRect(0, 0, w, h);

  const options = ['A', 'B', 'C', 'D'];
  const optH = h / 5;
  const optW = w * 0.7;
  const startX = w * 0.15;
  const startY = optH * 0.8;

  ctx.font = 'bold 16px "JetBrains Mono", monospace';

  options.forEach((opt, i) => {
    const y = startY + i * optH;
    const phase = (t * 0.5 + i * 0.5) % 4;
    const isActive = Math.floor(phase) === i;
    const alpha = isActive ? 0.6 + Math.sin(t * 3) * 0.2 : 0.2;

    // Option box
    ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
    ctx.fillStyle = `rgba(139, 92, 246, ${alpha * 0.15})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(startX, y, optW, optH * 0.7, 6);
    ctx.fill();
    ctx.stroke();

    // Option label
    ctx.fillStyle = `rgba(139, 92, 246, ${alpha + 0.3})`;
    ctx.fillText(opt, startX + 15, y + optH * 0.45);

    // Check mark for active option
    if (isActive && Math.sin(t * 3) > 0) {
      ctx.strokeStyle = `rgba(0, 240, 255, ${0.8})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(startX + optW - 30, y + optH * 0.3);
      ctx.lineTo(startX + optW - 22, y + optH * 0.45);
      ctx.lineTo(startX + optW - 12, y + optH * 0.2);
      ctx.stroke();
    }
  });
}

// 5. Embedding space: vector points clustering, similar ones close, different ones far
function embeddingSpace(ctx, w, h, t) {
  ctx.fillStyle = '#081018';
  ctx.fillRect(0, 0, w, h);

  // Define 3 clusters
  const clusters = [
    { cx: w * 0.3, cy: h * 0.4, color: [0, 240, 255], count: 20 },
    { cx: w * 0.65, cy: h * 0.35, color: [255, 184, 0], count: 18 },
    { cx: w * 0.5, cy: h * 0.7, color: [139, 92, 246], count: 16 },
  ];

  clusters.forEach((cluster, ci) => {
    for (let i = 0; i < cluster.count; i++) {
      const angle = (i / cluster.count) * Math.PI * 2 + t * 0.3;
      const spread = 40 + Math.sin(t + i + ci) * 15;
      const x = cluster.cx + Math.cos(angle + i * 0.5) * spread;
      const y = cluster.cy + Math.sin(angle + i * 0.5) * spread;
      const s = 3 + Math.sin(t * 2 + i) * 1.5;

      // Point
      ctx.fillStyle = `rgba(${cluster.color.join(',')}, ${0.4 + Math.sin(t + i) * 0.2})`;
      ctx.beginPath();
      ctx.arc(x, y, s, 0, Math.PI * 2);
      ctx.fill();

      // Connection to cluster center (sparse)
      if (i % 4 === 0) {
        ctx.strokeStyle = `rgba(${cluster.color.join(',')}, 0.1)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cluster.cx, cluster.cy);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }

    // Cluster center
    ctx.fillStyle = `rgba(${cluster.color.join(',')}, 0.3)`;
    ctx.beginPath();
    ctx.arc(cluster.cx, cluster.cy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(${cluster.color.join(',')}, 0.6)`;
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

// 6. Safety shield: scanning lines filtering dangerous content
function safetyShield(ctx, w, h, t) {
  ctx.fillStyle = '#140a10';
  ctx.fillRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;

  // Shield hexagon layers
  for (let i = 0; i < 4; i++) {
    const radius = 35 + i * 20 + Math.sin(t * 1.5 + i) * 3;
    ctx.beginPath();
    for (let j = 0; j <= 6; j++) {
      const angle = (j / 6) * Math.PI * 2 + Math.PI / 6;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      j === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(255, 45, 107, ${0.15 + i * 0.08})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Scanning line
  const scanY = ((t * 60) % (h + 40)) - 20;
  const grad = ctx.createLinearGradient(0, scanY - 15, 0, scanY + 15);
  grad.addColorStop(0, 'rgba(0, 240, 255, 0)');
  grad.addColorStop(0.5, 'rgba(0, 240, 255, 0.4)');
  grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, scanY - 15, w, 30);

  // Filtered "danger" markers
  for (let i = 0; i < 6; i++) {
    const mx = w * (0.15 + i * 0.14);
    const my = h * (0.2 + (i % 3) * 0.3);
    const dist = Math.abs(scanY - my);
    if (dist < 50) {
      const alpha = (1 - dist / 50) * 0.6;
      ctx.strokeStyle = `rgba(255, 45, 107, ${alpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mx - 6, my - 6);
      ctx.lineTo(mx + 6, my + 6);
      ctx.moveTo(mx + 6, my - 6);
      ctx.lineTo(mx - 6, my + 6);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(255, 45, 107, 0.15)';
      ctx.fillRect(mx - 4, my - 4, 8, 8);
    }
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
  if (!grid) return;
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
    item.addEventListener('click', () => {
      window.location.href = `project-detail.html?id=${work.id}`;
    });
    grid.appendChild(item);
  });
}

/* ===== DETAIL PAGE ===== */

function initDetailPage() {
  const page = document.getElementById('detailPage');
  if (!page) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const work = WORKS.find(w => w.id === id);

  if (!work) {
    window.location.href = 'projects.html';
    return;
  }

  document.title = `${work.title} - wlgang`;
  document.getElementById('detailTitle').textContent = work.title;
  document.getElementById('detailDesc').textContent = work.desc;

  const tagEl = document.getElementById('detailTag');
  tagEl.textContent = work.tagLabel;
  tagEl.className = `detail-tag tag-${work.tag}`;

  document.getElementById('detailTech').innerHTML =
    work.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

  const canvas = document.getElementById('detailCanvas');
  if (canvas) {
    activeDetailWork = work;
  }
}

let activeDetailWork = null;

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

  if (activeDetailWork) {
    const dc = document.getElementById('detailCanvas');
    if (dc) {
      const rect = dc.parentElement.getBoundingClientRect();
      if (!canvasMap.has(dc) || canvasMap.get(dc).w !== rect.width) {
        canvasMap.set(dc, resizeCanvas(dc));
      }
      const { w, h, ctx } = canvasMap.get(dc);
      activeDetailWork.draw(ctx, w, h, t);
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
initDetailPage();
setupScrollReveal();
requestAnimationFrame(animate);

window.addEventListener('resize', () => canvasMap.clear());
