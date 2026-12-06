// ==========================================
// 1. Navegação e Menu Dropdown
// ==========================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const githubDropdown = document.getElementById('githubDropdown');
const githubDropdownBtn = document.getElementById('githubDropdownBtn');

if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

if (githubDropdown && githubDropdownBtn) {
  githubDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = githubDropdown.classList.toggle('open');
    githubDropdownBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!githubDropdown.contains(e.target)) {
      githubDropdown.classList.remove('open');
      githubDropdownBtn.setAttribute('aria-expanded', 'false');
    }
  });

  githubDropdown.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      githubDropdown.classList.remove('open');
      githubDropdownBtn.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('open');
    });
  });
}

// ==========================================
// 2. Motor de Áudio da Bateria (Web Audio API)
// ==========================================
let audioCtx = null;
let masterGain = null;
let mediaAudioDest = null;

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.85;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function createNoiseBuffer(ctx, duration = 0.3) {
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function playDrumSound(type, volume = 1) {
  const ctx = ensureAudio();
  const now = ctx.currentTime;
  const dest = masterGain;

  if (type === 'kick') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    gain.gain.setValueAtTime(1.0 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.34);
  } else if (type === 'snare') {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.22);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 950;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.65 * volume, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(dest);
    noise.start(now);

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.09);
    oscGain.gain.setValueAtTime(0.55 * volume, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(oscGain);
    oscGain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.12);
  } else if (type === 'hihat') {
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.08);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    noise.start(now);
  } else if (type === 'tom1' || type === 'tom2' || type === 'floor') {
    const startFreq = type === 'tom1' ? 210 : type === 'tom2' ? 155 : 105;
    const endFreq = type === 'tom1' ? 110 : type === 'tom2' ? 82 : 52;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.22);
    gain.gain.setValueAtTime(0.8 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.3);
  } else if (type === 'crash' || type === 'ride') {
    const dur = type === 'crash' ? 0.85 : 0.45;
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, dur);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = type === 'crash' ? 5200 : 7200;
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime((type === 'crash' ? 0.55 : 0.35) * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    noise.start(now);
  }
}

// ==========================================
// 3. Bateria Virtual Interativa & Levada 1-2-3-4
// ==========================================
const padElements = document.querySelectorAll('.drum-pad');
const lastHitLabel = document.getElementById('lastHitLabel');
const btnDemoBeat = document.getElementById('btnDemoBeat');
const portalBpmInput = document.getElementById('portalBpm');
const portalBpmVal = document.getElementById('portalBpmVal');

const soundLabels = {
  kick: 'Bumbo ("TUM") — Pé direito',
  snare: 'Caixa ("TÁ") — Mão esquerda',
  hihat: 'Chimbal ("TSI") — Mão direita',
  tom1: 'Tom 1 (Agudo)',
  tom2: 'Tom 2 (Médio)',
  floor: 'Surdo (Grave)',
  crash: 'Prato de Ataque',
  ride: 'Prato de Condução',
};

function triggerPad(sound) {
  playDrumSound(sound);
  const el = document.querySelector(`.drum-pad[data-sound="${sound}"]`);
  if (el) {
    el.classList.add('hit');
    setTimeout(() => el.classList.remove('hit'), 120);
  }
  if (lastHitLabel && soundLabels[sound]) {
    lastHitLabel.textContent = `🎵 Você tocou: ${soundLabels[sound]}`;
  }
}

padElements.forEach((pad) => {
  pad.addEventListener('click', () => triggerPad(pad.dataset.sound));
});

const keyMap = {
  ' ': 'kick',
  'a': 'hihat',
  's': 'snare',
  'd': 'floor',
  'q': 'crash',
  'w': 'tom1',
  'e': 'tom2',
  'r': 'ride',
};

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  const key = e.key.toLowerCase();
  if (keyMap[key]) {
    if (key === ' ') e.preventDefault();
    triggerPad(keyMap[key]);
  }
});

let demoTimer = null;
let demoStep = 0;

function updateBeatDots(activeBeat) {
  for (let i = 1; i <= 4; i++) {
    const dot = document.getElementById(`beatNum${i}`);
    if (dot) dot.classList.toggle('active', i === activeBeat);
  }
}

function startStopDemoBeat() {
  if (demoTimer) {
    clearInterval(demoTimer);
    demoTimer = null;
    updateBeatDots(0);
    btnDemoBeat.textContent = '▶ Ouvir Primeira Levada (1-2-3-4)';
    return;
  }

  ensureAudio();
  demoStep = 0;
  btnDemoBeat.textContent = '⏹ Parar Levada Automática';

  const runTick = () => {
    const beat = (demoStep % 4) + 1;
    updateBeatDots(beat);
    triggerPad('hihat');
    if (beat === 1 || beat === 3) triggerPad('kick');
    if (beat === 2 || beat === 4) triggerPad('snare');
    demoStep++;
  };

  runTick();
  const ms = Math.round((60 / Number(portalBpmInput.value)) * 1000);
  demoTimer = setInterval(runTick, ms);
}

if (btnDemoBeat) {
  btnDemoBeat.addEventListener('click', startStopDemoBeat);
}

if (portalBpmInput) {
  portalBpmInput.addEventListener('input', () => {
    portalBpmVal.textContent = portalBpmInput.value;
    if (demoTimer) {
      clearInterval(demoTimer);
      demoTimer = null;
      startStopDemoBeat();
    }
  });
}

// ==========================================
// 4. Vídeo Tutorial Animado & Narrado (Canvas)
// ==========================================
const canvas = document.getElementById('tutorialCanvas');
const ctx2d = canvas ? canvas.getContext('2d') : null;
const videoOverlayPlay = document.getElementById('videoOverlayPlay');
const btnBigPlay = document.getElementById('btnBigPlay');
const btnVideoPlayPause = document.getElementById('btnVideoPlayPause');
const btnVideoRestart = document.getElementById('btnVideoRestart');
const videoSeek = document.getElementById('videoSeek');
const videoCurrentTime = document.getElementById('videoCurrentTime');
const videoTotalTime = document.getElementById('videoTotalTime');
const chkNarration = document.getElementById('chkNarration');
const chkDrumSfx = document.getElementById('chkDrumSfx');
const btnExportVideo = document.getElementById('btnExportVideo');
const videoStatusMsg = document.getElementById('videoStatusMsg');
const chapterBtns = document.querySelectorAll('.chapter-btn');

const CHAPTER_DURATION = 14; // segundos por capítulo
const TOTAL_DURATION = CHAPTER_DURATION * 6; // 84 segundos

const chapters = [
  {
    title: '1. Bem-vindo ao Portal Bateria Zero',
    accent: '#f59e0b',
    badge: 'PRIMEIROS PASSOS',
    narration: 'Bem-vindo ao Portal Bateria Zero! Aqui você aprende bateria do início com linguagem simples, sem precisar ter uma bateria em casa.',
    bullets: [
      'Conheça as 3 peças principais: Bumbo, Caixa e Chimbal',
      'Aprenda a segurar as baquetas sem tensão',
      'Siga o roteiro de 4 semanas integrado aos 4 apps do GitHub',
    ],
    urlPreview: 'Portal Bateria Zero • Primeiros Passos',
  },
  {
    title: '2. Bateria Virtual: Contando 1, 2, 3, 4',
    accent: '#fbbf24',
    badge: 'PRÁTICA IMEDIATA',
    narration: 'Na Bateria Virtual, clique nas peças ou use o teclado. Para fazer sua primeira levada, conte até quatro: bumbo no um e três, caixa no dois e quatro.',
    bullets: [
      'Espaço = Bumbo ("TUM") nos tempos 1 e 3',
      'Tecla S = Caixa ("TÁ") nos tempos 2 e 4',
      'Tecla A = Chimbal ("TSI") em todos os tempos',
    ],
    urlPreview: 'Bateria Virtual • Levada Automática (75 BPM)',
  },
  {
    title: '3. Projeto 1: DrumPad Academy (Rudimentos)',
    accent: '#f59e0b',
    badge: 'GITHUB: BateriaRudimentos',
    narration: 'No menu Projetos no GitHub, o primeiro passo é o DrumPad Academy. Ele traz cem exercícios para soltar as mãos alternando direita e esquerda.',
    bullets: [
      '100 rudimentos progressivos do básico ao avançado',
      'Ajuste a velocidade (BPM) bem devagar no começo',
      'Marque cada exercício como dominado conforme evolui',
    ],
    urlPreview: 'welles-abreu.github.io/BateriaRudimentos/',
  },
  {
    title: '4. Projeto 2: Treinador de Viradas',
    accent: '#3b82f6',
    badge: 'GITHUB: BateriaViradas',
    narration: 'O segundo projeto é o Treinador de Viradas. Ele ensina cem viradas pelos tambores com o modo Contexto Musical, para você nunca se perder no tempo.',
    bullets: [
      'Modo Só a Virada ou Contexto Musical (3 ritmos + virada)',
      'Salva seu recorde de velocidade (BPM máximo)',
      'Exporte e guarde seu progresso quando quiser',
    ],
    urlPreview: 'welles-abreu.github.io/BateriaViradas/',
  },
  {
    title: '5. Projeto 3: Treinador de Bateria Rock',
    accent: '#10b981',
    badge: 'GITHUB: BateriaRock',
    narration: 'O terceiro projeto é o Treinador de Bateria Rock. São cem músicas clássicas com três níveis de dificuldade e Loop A-B para repetir trechos.',
    bullets: [
      '100 músicas de rock separadas por tamanho e nível',
      'Nível 1 (fácil), Nível 2 (médio) e Nível 3 (completo)',
      'Loop A-B e metrônomo para treinar sem pressa',
    ],
    urlPreview: 'welles-abreu.github.io/BateriaRock/',
  },
  {
    title: '6. Projeto 4: Faith No More — Epic & IA',
    accent: '#f43f5e',
    badge: 'GITHUB: epic-drum-trainer',
    narration: 'Por fim, toque uma música inteira no estúdio da música Epic, do Faith No More! Tudo foi construído com inteligência artificial e agentes para facilitar seu aprendizado.',
    bullets: [
      'Modo Simplificado para iniciantes e Modo Original',
      'Avance compasso por compasso com Auto +2 BPM',
      'Criado com Agentes de IA: didática, áudio e código aberto',
    ],
    urlPreview: 'welles-abreu.github.io/epic-drum-trainer/',
  },
];

let isPlayingVideo = false;
let videoElapsed = 0;
let lastFrameTs = null;
let rafId = null;
let lastSpokenChapter = -1;
let lastSfxBeat = -1;

function formatSec(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${m}:${r}`;
}

function speakChapter(idx) {
  if (!chkNarration || !chkNarration.checked) return;
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(chapters[idx].narration);
  utter.lang = 'pt-BR';
  utter.rate = 1.03;
  window.speechSynthesis.speak(utter);
}

function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function renderVideoFrame(timeSec) {
  if (!ctx2d) return;
  const W = canvas.width;
  const H = canvas.height;
  const chIdx = Math.min(chapters.length - 1, Math.floor(timeSec / CHAPTER_DURATION));
  const ch = chapters[chIdx];
  const localT = timeSec - chIdx * CHAPTER_DURATION;
  const pulse = 0.5 + 0.5 * Math.sin(localT * 4.5);

  // Fundo estilo estúdio
  const grad = ctx2d.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#090d16');
  grad.addColorStop(1, '#121b2e');
  ctx2d.fillStyle = grad;
  ctx2d.fillRect(0, 0, W, H);

  // Brilho suave de destaque
  ctx2d.fillStyle = ch.accent + '22';
  ctx2d.beginPath();
  ctx2d.arc(W * 0.78, H * 0.35, 220 + pulse * 18, 0, Math.PI * 2);
  ctx2d.fill();

  // Barra superior simulando navegador
  drawRoundedRect(ctx2d, 48, 34, W - 96, 56, 14, '#161f32', 'rgba(148,163,184,0.22)');
  ctx2d.fillStyle = '#ef4444'; ctx2d.beginPath(); ctx2d.arc(78, 62, 7, 0, Math.PI * 2); ctx2d.fill();
  ctx2d.fillStyle = '#f59e0b'; ctx2d.beginPath(); ctx2d.arc(102, 62, 7, 0, Math.PI * 2); ctx2d.fill();
  ctx2d.fillStyle = '#10b981'; ctx2d.beginPath(); ctx2d.arc(126, 62, 7, 0, Math.PI * 2); ctx2d.fill();

  ctx2d.fillStyle = '#cbd5e1';
  ctx2d.font = '600 20px Inter, sans-serif';
  ctx2d.fillText(ch.urlPreview, 160, 69);

  // Badge do capítulo
  drawRoundedRect(ctx2d, 56, 118, 310, 38, 999, ch.accent + '26', ch.accent);
  ctx2d.fillStyle = ch.accent;
  ctx2d.font = '700 17px Inter, sans-serif';
  ctx2d.fillText(ch.badge, 76, 143);

  // Título do capítulo
  ctx2d.fillStyle = '#f8fafc';
  ctx2d.font = '700 40px Space Grotesk, Inter, sans-serif';
  ctx2d.fillText(ch.title, 56, 206);

  // Lista de pontos (aparecendo em sequência)
  ch.bullets.forEach((b, i) => {
    const appear = Math.min(1, Math.max(0, (localT - i * 1.4) / 0.5));
    ctx2d.save();
    ctx2d.globalAlpha = appear;
    drawRoundedRect(ctx2d, 56, 240 + i * 76, 650, 60, 12, 'rgba(22, 31, 50, 0.9)', 'rgba(148,163,184,0.2)');
    ctx2d.fillStyle = ch.accent;
    ctx2d.font = '700 22px Inter, sans-serif';
    ctx2d.fillText('✓', 78, 278 + i * 76);
    ctx2d.fillStyle = '#e2e8f0';
    ctx2d.font = '500 21px Inter, sans-serif';
    ctx2d.fillText(b, 112, 278 + i * 76);
    ctx2d.restore();
  });

  // Painel direito interativo animado por capítulo
  drawRoundedRect(ctx2d, 745, 130, 480, 390, 20, '#0f1626', 'rgba(148,163,184,0.25)');
  const beatIdx = Math.floor(localT * 1.5) % 4; // 0..3

  ctx2d.fillStyle = '#94a3b8';
  ctx2d.font = '700 16px Inter, sans-serif';
  ctx2d.fillText('DEMONSTRAÇÃO VISUAL', 775, 168);

  if (chIdx === 1 || chIdx === 2) {
    // 4 pads/tempos animando
    const labels = chIdx === 1 ? ['1: BUMBO', '2: CAIXA', '3: BUMBO', '4: CAIXA'] : ['1: DIR (R)', '2: ESQ (L)', '3: DIR (R)', '4: ESQ (L)'];
    for (let i = 0; i < 4; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = 778 + col * 215;
      const py = 200 + row * 135;
      const active = i === beatIdx;
      drawRoundedRect(ctx2d, px, py, 195, 115, 14, active ? ch.accent : '#161f32', active ? '#ffffff' : 'rgba(148,163,184,0.25)');
      ctx2d.fillStyle = active ? '#0b0f19' : '#f8fafc';
      ctx2d.font = '700 22px Inter, sans-serif';
      ctx2d.fillText(labels[i], px + 24, py + 65);
    }
  } else {
    // Barra de compassos + botão em destaque
    for (let i = 0; i < 4; i++) {
      const active = i === beatIdx;
      drawRoundedRect(ctx2d, 778 + i * 106, 210, 94, 94, 14, active ? ch.accent : '#161f32', 'rgba(148,163,184,0.25)');
      ctx2d.fillStyle = active ? '#0b0f19' : '#e2e8f0';
      ctx2d.font = '800 32px Space Grotesk, sans-serif';
      ctx2d.fillText(String(i + 1), 815 + i * 106, 268);
    }
    drawRoundedRect(ctx2d, 778, 340, 412, 64, 14, '#161f32', ch.accent);
    ctx2d.fillStyle = '#f8fafc';
    ctx2d.font = '600 20px Inter, sans-serif';
    ctx2d.fillText(chIdx === 5 ? 'Modo Simplificado • Auto +2 BPM' : 'Clique no Menu "Projetos no GitHub"', 805, 379);
  }

  // Cursor animado apontando
  const curX = 830 + Math.sin(localT * 1.8) * 110;
  const curY = 270 + Math.cos(localT * 1.4) * 55;
  ctx2d.fillStyle = '#ffffff';
  ctx2d.beginPath();
  ctx2d.moveTo(curX, curY);
  ctx2d.lineTo(curX + 20, curY + 14);
  ctx2d.lineTo(curX + 9, curY + 16);
  ctx2d.lineTo(curX + 14, curY + 28);
  ctx2d.lineTo(curX + 7, curY + 30);
  ctx2d.lineTo(curX + 2, curY + 18);
  ctx2d.lineTo(curX - 6, curY + 24);
  ctx2d.closePath();
  ctx2d.fill();

  // Legenda em Português na base
  drawRoundedRect(ctx2d, 48, H - 130, W - 96, 92, 14, 'rgba(5, 8, 17, 0.88)', 'rgba(245,158,11,0.35)');
  ctx2d.fillStyle = '#fcd34d';
  ctx2d.font = '700 15px Inter, sans-serif';
  ctx2d.fillText('LEGENDA', 72, H - 98);

  ctx2d.fillStyle = '#f8fafc';
  ctx2d.font = '500 22px Inter, sans-serif';
  const words = ch.narration.split(' ');
  let line1 = '';
  let line2 = '';
  words.forEach((w) => {
    if ((line1 + ' ' + w).length < 78 && !line2) {
      line1 = (line1 + ' ' + w).trim();
    } else {
      line2 = (line2 + ' ' + w).trim();
    }
  });
  ctx2d.fillText(line1, 72, H - 68);
  if (line2) ctx2d.fillText(line2, 72, H - 42);

  // Atualiza barra de progresso e capítulos
  if (videoSeek) videoSeek.value = String((timeSec / TOTAL_DURATION) * 100);
  if (videoCurrentTime) videoCurrentTime.textContent = formatSec(timeSec);
  chapterBtns.forEach((b, idx) => b.classList.toggle('active', idx === chIdx));
}

function tickVideo(ts) {
  if (!isPlayingVideo) return;
  if (lastFrameTs === null) lastFrameTs = ts;
  const dt = (ts - lastFrameTs) / 1000;
  lastFrameTs = ts;
  videoElapsed += dt;

  if (videoElapsed >= TOTAL_DURATION) {
    videoElapsed = TOTAL_DURATION;
    renderVideoFrame(videoElapsed);
    pauseVideo();
    videoStatusMsg.textContent = '✅ Vídeo tutorial concluído! Você pode reiniciar ou abrir qualquer projeto no menu.';
    return;
  }

  const chIdx = Math.floor(videoElapsed / CHAPTER_DURATION);
  if (chIdx !== lastSpokenChapter) {
    lastSpokenChapter = chIdx;
    speakChapter(chIdx);
    videoStatusMsg.textContent = `Reproduzindo: ${chapters[chIdx].title}`;
  }

  // Efeito sonoro sutil de bateria a cada batida do vídeo
  const globalBeat = Math.floor(videoElapsed * 1.5);
  if (globalBeat !== lastSfxBeat) {
    lastSfxBeat = globalBeat;
    if (chkDrumSfx && chkDrumSfx.checked) {
      const b = globalBeat % 4;
      playDrumSound('hihat', 0.28);
      if (b === 0 || b === 2) playDrumSound('kick', 0.35);
      if (b === 1 || b === 3) playDrumSound('snare', 0.3);
    }
  }

  renderVideoFrame(videoElapsed);
  rafId = requestAnimationFrame(tickVideo);
}

function playVideo() {
  ensureAudio();
  isPlayingVideo = true;
  lastFrameTs = null;
  if (videoOverlayPlay) videoOverlayPlay.classList.add('hidden');
  if (btnVideoPlayPause) btnVideoPlayPause.textContent = '⏸ Pausar';
  const chIdx = Math.min(chapters.length - 1, Math.floor(videoElapsed / CHAPTER_DURATION));
  if (chIdx !== lastSpokenChapter) {
    lastSpokenChapter = chIdx;
    speakChapter(chIdx);
  }
  rafId = requestAnimationFrame(tickVideo);
}

function pauseVideo() {
  isPlayingVideo = false;
  if (rafId) cancelAnimationFrame(rafId);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (btnVideoPlayPause) btnVideoPlayPause.textContent = '▶ Continuar';
}

function jumpToChapter(idx) {
  videoElapsed = idx * CHAPTER_DURATION;
  lastSpokenChapter = -1;
  lastSfxBeat = -1;
  renderVideoFrame(videoElapsed);
  if (isPlayingVideo) {
    lastSpokenChapter = idx;
    speakChapter(idx);
    videoStatusMsg.textContent = `Reproduzindo: ${chapters[idx].title}`;
  } else {
    playVideo();
  }
}

if (canvas) {
  if (videoTotalTime) videoTotalTime.textContent = formatSec(TOTAL_DURATION);
  renderVideoFrame(0);

  btnBigPlay?.addEventListener('click', playVideo);
  btnVideoPlayPause?.addEventListener('click', () => (isPlayingVideo ? pauseVideo() : playVideo()));
  btnVideoRestart?.addEventListener('click', () => {
    videoElapsed = 0;
    lastSpokenChapter = -1;
    lastSfxBeat = -1;
    playVideo();
  });

  videoSeek?.addEventListener('input', () => {
    videoElapsed = (Number(videoSeek.value) / 100) * TOTAL_DURATION;
    lastSpokenChapter = -1;
    renderVideoFrame(videoElapsed);
  });

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => jumpToChapter(Number(btn.dataset.chapter)));
  });

  chkNarration?.addEventListener('change', () => {
    if (!chkNarration.checked && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  });

  // Gravação e download do vídeo (.webm) direto do navegador
  let recorder = null;
  let recordedChunks = [];

  btnExportVideo?.addEventListener('click', () => {
    if (!window.MediaRecorder || !canvas.captureStream) {
      videoStatusMsg.textContent = 'Seu navegador não suporta gravação automática de vídeo (.webm). Use Chrome ou Edge.';
      return;
    }

    if (recorder && recorder.state === 'recording') {
      recorder.stop();
      return;
    }

    ensureAudio();
    if (!mediaAudioDest) {
      mediaAudioDest = audioCtx.createMediaStreamDestination();
      masterGain.connect(mediaAudioDest);
    }

    const canvasStream = canvas.captureStream(30);
    const combinedStream = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...mediaAudioDest.stream.getAudioTracks(),
    ]);

    recordedChunks = [];
    recorder = new MediaRecorder(combinedStream, { mimeType: 'video/webm' });

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'video-tutorial-portal-bateria.webm';
      a.click();
      URL.revokeObjectURL(url);
      btnExportVideo.textContent = '⬇ Gravar e Baixar Vídeo (.webm)';
      videoStatusMsg.textContent = '✅ Download do vídeo (.webm) iniciado!';
    };

    videoElapsed = 0;
    lastSpokenChapter = -1;
    lastSfxBeat = -1;
    recorder.start();
    btnExportVideo.textContent = '⏹ Parar Gravação e Baixar';
    videoStatusMsg.textContent = '🔴 Gravando vídeo tutorial... Clique em "Parar Gravação" quando quiser baixar (ou aguarde terminar).';
    if (!isPlayingVideo) playVideo();
  });
}
