/* ============================================
   DX7 UNIVERSE — HUB PAGE LOGIC
   ============================================ */

// YouTube video data
const youtubeVideos = [
  { id: "OGPD0ZBVNfI", title: "The Yamaha DX7 — 梦幻合成器", channel: "Doctor Mix", views: "1.8M", tag: "纪录片" },
  { id: "Q1Ha0MMT0aA", title: "Famous DX7 Sounds — 经典音色合集", channel: "RetroSound", views: "498K", tag: "音色展示" },
  { id: "VCd2t_Fl4Zs", title: "21首你一定听过的DX7 Riffs", channel: "Andy Whitmore", views: "84K", tag: "Riff演示" },
  { id: "8VUnJG-VqMU", title: "用DX7翻玩2017年热门歌曲", channel: "Woody Piano Shack", views: "189K", tag: "翻玩" },
  { id: "zRSNe0LVxRM", title: "DX7如何改变了音乐", channel: "Polyphonic", views: "320K", tag: "纪录片" },
  { id: "cL2JCDTn2Pc", title: "FM合成 — 简单易懂的解释", channel: "MadFame", views: "150K", tag: "教程" },
  { id: "Y7M0KTTdRmE", title: "2024年买DX7值不值?", channel: "BoBeats", views: "120K", tag: "评测" },
  { id: "WL0b6V2FXKE", title: "DX7 vs 现代FM合成器", channel: "Loopop", views: "130K", tag: "对比" },
  { id: "A1eiqOqFx00", title: "DX7 氛围音乐即兴", channel: "Starsky Carr", views: "75K", tag: "演奏" }
];

// Render videos
function renderVideos() {
  const grid = document.getElementById('youtubeGrid');
  if (!grid) return;
  grid.innerHTML = youtubeVideos.map(v => `
    <div class="video-card" onclick="openYT('${v.id}')">
      <div class="video-thumbnail">
        <img src="https://img.youtube.com/vi/${v.id}/mqdefault.jpg" alt="${v.title}" loading="lazy">
        <div class="play-icon"></div>
      </div>
      <div class="video-card-info">
        <div class="video-card-title">${v.title}</div>
        <div class="video-card-channel">${v.channel} · ${v.views} views</div>
        <div class="video-tag">${v.tag}</div>
      </div>
    </div>
  `).join('');
}

// YouTube modal
function openYT(id) {
  const modal = document.getElementById('ytModal');
  const iframe = document.getElementById('ytEmbed');
  iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1`;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeYT() {
  const modal = document.getElementById('ytModal');
  const iframe = document.getElementById('ytEmbed');
  modal.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => { iframe.src = ''; }, 300);
}

// FM Waveform canvas
function initWaveCanvas() {
  const canvas = document.getElementById('waveCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animId, time = 0;

  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let w = 0; w < 6; w++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(0, 255, 65, ${0.02 + w * 0.012})`;
      ctx.lineWidth = 1;
      const yOff = canvas.height / 2 + (w - 2.5) * 70;
      const freq = 0.003 + w * 0.0008;
      const modFreq = 0.007 + w * 0.003;
      const modAmp = 25 + w * 12;
      const amp = 35 + w * 18;
      for (let x = 0; x < canvas.width; x++) {
        const mod = Math.sin(x * modFreq + time * (0.4 + w * 0.15)) * modAmp;
        const y = yOff + Math.sin(x * freq + mod * 0.05 + time * (0.25 + w * 0.08)) * amp;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // Center glow
    const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, 350);
    g.addColorStop(0, 'rgba(0,255,65,0.025)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    time += 0.018;
    animId = requestAnimationFrame(draw);
  }
  draw();

  // Pause when not visible
  const obs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!animId) draw(); }
    else { cancelAnimationFrame(animId); animId = null; }
  });
  obs.observe(canvas);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderVideos();
  initWaveCanvas();

  // Add YouTube modal to body
  if (!document.getElementById('ytModal')) {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="modal-overlay" id="ytModal" onclick="if(event.target===this)closeYT()">
        <div class="modal-content">
          <button class="modal-close" onclick="closeYT()">✕</button>
          <iframe id="ytEmbed" src="" width="100%" height="100%" frameborder="0"
            allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
            allowfullscreen style="border-radius:12px;"></iframe>
        </div>
      </div>
    `);
  }
});
