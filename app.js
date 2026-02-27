/* ============================================
   DX7 UNIVERSE - Application Logic v2
   ============================================ */

// === DATA ===
const musicData = [
    { id: 1, title: "Take On Me", artist: "A-ha", year: 1985, patch: "Bass 1", cat: "pop", spotifyId: "2WfaOiMkCvy7F5fcp2zZ8L" },
    { id: 2, title: "What's Love Got to Do With It", artist: "Tina Turner", year: 1984, patch: "Caliope", cat: "pop", spotifyId: "3UEj0mAIuBLAqdNKuSJFBa" },
    { id: 3, title: "Billie Jean", artist: "Michael Jackson", year: 1982, patch: "E.Piano", cat: "pop", spotifyId: "5ChkMS8OtdzJeqyybCc9R5" },
    { id: 4, title: "When Doves Cry", artist: "Prince", year: 1984, patch: "Multiple DX7", cat: "pop", spotifyId: "62LJFaYihsdVrrkgUOJC05" },
    { id: 5, title: "Against All Odds", artist: "Phil Collins", year: 1984, patch: "E.Piano", cat: "pop", spotifyId: "0ikz6tENMONtK6qGkOrU3c" },
    { id: 6, title: "Africa", artist: "Toto", year: 1982, patch: "Multiple DX7", cat: "pop", spotifyId: "2374M0fQpWi3dLnB54qaLX" },
    { id: 7, title: "Sacrifice", artist: "Elton John", year: 1989, patch: "E.Piano 1", cat: "pop", spotifyId: "6wVWJl64yFIGG5kblBfbNq" },
    { id: 8, title: "Saving All My Love for You", artist: "Whitney Houston", year: 1985, patch: "E.Piano", cat: "pop", spotifyId: "3dYD57lFwGECTEPNsAxdxb" },
    { id: 9, title: "Greatest Love of All", artist: "Whitney Houston", year: 1986, patch: "E.Piano", cat: "pop", spotifyId: "1LYUHA1KAnHTjO3LWCZQHF" },
    { id: 10, title: "Smalltown Boy", artist: "Bronski Beat", year: 1984, patch: "Synth", cat: "pop", spotifyId: "0x0cJPKJIkgAZFq3TslcSf" },
    { id: 11, title: "The Best", artist: "Tina Turner", year: 1989, patch: "Multiple DX7", cat: "pop", spotifyId: "1RpHJ9VuiiCpYIfubMrhHa" },
    { id: 12, title: "Who Wants to Live Forever", artist: "Queen", year: 1986, patch: "SYN-ORCH", cat: "pop", spotifyId: "3Vn9oCZbdC1v9x4DnSMqpa" },
    { id: 13, title: "Twin Peaks Theme", artist: "Angelo Badalamenti", year: 1990, patch: "E.Piano 1", cat: "film", spotifyId: "0kV6mHmhD8S4jNjUGFQFag" },
    { id: 14, title: "Take My Breath Away", artist: "Berlin", year: 1986, patch: "Bass 2", cat: "film", spotifyId: "63NWKKG8mQMJqrsYgc5tCi" },
    { id: 15, title: "Danger Zone", artist: "Kenny Loggins", year: 1986, patch: "Bass 1 Slap", cat: "film", spotifyId: "34x6hEJgGAOQvmlMql5Ige" },
    { id: 16, title: "Hungry Eyes", artist: "Eric Carmen", year: 1987, patch: "Tubular Bells", cat: "film", spotifyId: "3H2cjGHRtTnAu0eZnULzMC" },
    { id: 17, title: "Ghostbusters", artist: "Ray Parker Jr.", year: 1984, patch: "DX7", cat: "film", spotifyId: "04vuNMCGBIsYePddYBzmbg" },
    { id: 18, title: "Dire, Dire Docks", artist: "Koji Kondo (SM64)", year: 1996, patch: "FM E.Piano", cat: "film", spotifyId: "32BH3miGGUKKJpoQd8EQKP" },
    { id: 19, title: "Bizarre Love Triangle", artist: "New Order", year: 1986, patch: "FM Synth", cat: "electronic", spotifyId: "7wBJfHzpfVYqImhY2tMkOg" },
    { id: 20, title: "True Faith", artist: "New Order", year: 1987, patch: "FM Synth", cat: "electronic", spotifyId: "0PJjOxJNPSHfLiaJxfSnrz" },
    { id: 21, title: "Never Gonna Give You Up", artist: "Rick Astley", year: 1987, patch: "DX7 Bass", cat: "electronic", spotifyId: "4PTG3Z6ehGkBFwjybzWkR8" },
    { id: 22, title: "Self Control", artist: "Laura Branigan", year: 1984, patch: "TUB ERUPT", cat: "electronic", spotifyId: "3JH4dl71Un3M7dCgnGadBh" },
    { id: 23, title: "An Ending (Ascent)", artist: "Brian Eno", year: 1983, patch: "DX7 Ambient", cat: "electronic", spotifyId: "1VAUFBGWbNQN3seZnU9loB" },
    { id: 24, title: "The Celts", artist: "Enya", year: 1986, patch: "TUB BELLS", cat: "electronic", spotifyId: "0GJz4KxnGJm4t1b7OhVfJY" },
    { id: 25, title: "Smooth Criminal", artist: "Michael Jackson", year: 1988, patch: "E.Piano", cat: "rnb", spotifyId: "4we5JDzqnCwJcRpcnvBPv5" },
    { id: 26, title: "Another Part of Me", artist: "Michael Jackson", year: 1988, patch: "DX7 Bass", cat: "rnb", spotifyId: "45Hs5LoKEi3FlGFbZjwYqs" },
    { id: 27, title: "Control", artist: "Janet Jackson", year: 1986, patch: "DX7", cat: "rnb", spotifyId: "7aAOmVLYDBdOqAQCjCiA9G" },
    { id: 28, title: "Got to Be Certain", artist: "Kylie Minogue", year: 1988, patch: "DX7 Bass", cat: "rnb", spotifyId: "2blBZ24xyA1cjuGDAR04rN" },
    { id: 29, title: "Domino", artist: "Genesis", year: 1986, patch: "Stratochord", cat: "pop", spotifyId: "3RUhTqOxolVsPHxZ0BNMQY" },
    { id: 30, title: "Ongaku Zukan (音楽図鑑)", artist: "坂本龍一", year: 1984, patch: "Full DX7", cat: "electronic", spotifyId: "4Jkp8OEiV6VB0e30WtJl3q" }
];

const youtubeVideos = [
    { id: "OGPD0ZBVNfI", title: "The Yamaha DX7 Dream Synthesizer", channel: "Doctor Mix", views: "1.8M", tag: "纪录片" },
    { id: "Q1Ha0MMT0aA", title: "Famous Yamaha DX7 Sounds", channel: "RetroSound", views: "498K", tag: "音色展示" },
    { id: "VCd2t_Fl4Zs", title: "21 Iconic Riffs You Know (DX7!)", channel: "Andy Whitmore", views: "84K", tag: "Riff演示" },
    { id: "8VUnJG-VqMU", title: "DX7 Does Hits of 2017", channel: "Woody Piano Shack", views: "189K", tag: "翻玩" },
    { id: "zRSNe0LVxRM", title: "How the DX7 Changed Music", channel: "Polyphonic", views: "320K", tag: "纪录片" },
    { id: "cL2JCDTn2Pc", title: "DX7 FM Synthesis Explained Simply", channel: "MadFame", views: "150K", tag: "教程" },
    { id: "Y7M0KTTdRmE", title: "I Bought a DX7 in 2024 - Worth it?", channel: "BoBeats", views: "120K", tag: "评测" },
    { id: "gkkQxzrTp7M", title: "DX7: The Synth That Ruled the '80s", channel: "Sound On Sound", views: "95K", tag: "历史" },
    { id: "A1eiqOqFx00", title: "DX7 Ambient Music Session", channel: "Starsky Carr", views: "75K", tag: "演奏" },
    { id: "ipzR9bhei_o", title: "DX7 Bass Sounds - In the Mix", channel: "In The Mix", views: "68K", tag: "教程" },
    { id: "KhgYPD0hR5c", title: "Twin Peaks Theme on DX7", channel: "Synth Riders", views: "55K", tag: "翻弹" },
    { id: "WL0b6V2FXKE", title: "DX7 vs Modern FM Synths", channel: "Loopop", views: "130K", tag: "对比" }
];

const artistsData = [
    { name: "Brian Eno", initial: "BE", desc: "DX7编程大师。曾同时拥有7台DX7，Apollo专辑全面运用DX7氛围音色。在Keyboard杂志上分享FM编程方法。", songs: "Apollo · U2 · Coldplay制作" },
    { name: "坂本龍一", initial: "RS", desc: "日本电子音乐先驱，DX7最早的专业用户之一。《音楽図鑑》和多部电影配乐大量使用DX7。", songs: "音楽図鑑 · Merry Christmas Mr. Lawrence" },
    { name: "Michael Jackson", initial: "MJ", desc: "流行之王在Thriller和Bad专辑中广泛使用DX7。Billie Jean中的电钢琴成为永恒经典。", songs: "Billie Jean · Smooth Criminal" },
    { name: "Prince", initial: "P", desc: "在Purple Rain专辑中使用DX7。Prince对声音的创新探索与DX7的独特音色完美契合。", songs: "When Doves Cry · Purple Rain" },
    { name: "Whitney Houston", initial: "WH", desc: "DX7的E.Piano定义了Whitney Houston抒情歌曲的声音。Greatest Love of All的钢琴音色来自DX7。", songs: "Greatest Love of All" },
    { name: "Tina Turner", initial: "TT", desc: "What's Love Got to Do With It中的标志性笛声来自DX7的Caliope预设(#20)。", songs: "What's Love Got to Do With It" },
    { name: "A-ha", initial: "AH", desc: "Take On Me中经典的弹跳贝斯线来自DX7的Bass 1预设配Chorus效果器，成为80年代标志。", songs: "Take On Me" },
    { name: "Toro y Moi", initial: "TM", desc: "证明DX7远未过时。2017年专辑Boo Boo大量使用DX7s，展示FM合成在当代独立音乐中的生命力。", songs: "Boo Boo (2017)" },
    { name: "Queen (Brian May)", initial: "BM", desc: "Queen吉他手Brian May选择DX7的SYN-ORCH音色实现Who Wants to Live Forever的管弦乐开篇。", songs: "Who Wants to Live Forever" }
];

const filmsData = [
    { title: "Twin Peaks", year: "1990", composer: "Angelo Badalamenti", patch: "DX7 + TX7 的 E.Piano 1 定义了全剧的梦幻氛围" },
    { title: "Top Gun (壮志凌云)", year: "1986", composer: "多位艺术家", patch: "Take My Breath Away用Bass 2, Danger Zone用Bass 1 Slap" },
    { title: "Ghostbusters", year: "1984", composer: "Elmer Bernstein", patch: "配乐中使用了3台DX7合成管弦乐效果" },
    { title: "Dirty Dancing", year: "1987", composer: "Eric Carmen等", patch: "Hungry Eyes的前奏和副歌使用DX7铃铛音色" },
    { title: "Miami Vice", year: "1984-89", composer: "Jan Hammer", patch: "DX7是该剧标志性合成器配乐的核心" },
    { title: "Beverly Hills Cop", year: "1984", composer: "Harold Faltermeyer", patch: "DX7贡献了电子配乐的核心声音" },
    { title: "Super Mario 64", year: "1996", composer: "近藤浩治", patch: "Dire, Dire Docks使用类似DX7 E.Piano的FM音色" },
    { title: "X-Files", year: "1993", composer: "Mark Snow", patch: "经典主题曲中飘渺的声音与DX7 FM音色高度相关" }
];

// DX7 Sound Samples for Web Audio Demo
const soundSamples = [
    { name: "Bass C2", file: "samples/Yamaha-DX7-Bass-C2.wav", category: "bass", color: "#e91e63" },
    { name: "Bell Flute C5", file: "samples/Yamaha-DX7-Bell-Flute-C5.wav", category: "bell", color: "#9c27b0" },
    { name: "Brass S&H C2", file: "samples/Yamaha-DX7-Brass-S-H-C2.wav", category: "brass", color: "#673ab7" },
    { name: "Brs Chime C4", file: "samples/Yamaha-DX7-Brs-Chime-C4.wav", category: "bell", color: "#3f51b5" },
    { name: "Chime Strg C1", file: "samples/Yamaha-DX7-Chime-Strg-C1.wav", category: "bell", color: "#2196f3" },
    { name: "Chimes C6", file: "samples/Yamaha-DX7-Chimes-C6.wav", category: "bell", color: "#00bcd4" },
    { name: "Chimin C4", file: "samples/Yamaha-DX7-Chimin-C4.wav", category: "bell", color: "#009688" },
    { name: "Descent C2", file: "samples/Yamaha-DX7-Descent-C2.wav", category: "fx", color: "#4caf50" },
    { name: "Bass Drum", file: "samples/Yamaha-DX7-Bass-Drum.wav", category: "drum", color: "#ff9800" },
    { name: "Tom", file: "samples/Yamaha-DX7-Tom.wav", category: "drum", color: "#ff5722" }
];

// === AUDIO ENGINE ===
let audioCtx = null;
function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

const audioBuffers = {};
async function loadSample(sample) {
    if (audioBuffers[sample.file]) return audioBuffers[sample.file];
    try {
        const resp = await fetch(sample.file);
        const buf = await resp.arrayBuffer();
        const decoded = await getAudioCtx().decodeAudioData(buf);
        audioBuffers[sample.file] = decoded;
        return decoded;
    } catch (e) {
        console.warn('Failed to load:', sample.file, e);
        return null;
    }
}

function playSample(sample) {
    const ctx = getAudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    loadSample(sample).then(buffer => {
        if (!buffer) return;
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start(0);
    });
}

// === RENDER FUNCTIONS ===
function renderMusic(filter = 'all') {
    const grid = document.getElementById('musicGrid');
    if (!grid) return;
    const colors = ['#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#00bcd4', '#009688', '#4caf50', '#ff9800', '#ff5722'];
    const filtered = filter === 'all' ? musicData : musicData.filter(m => m.cat === filter);
    grid.innerHTML = filtered.map(m => `
    <div class="music-card" data-cat="${m.cat}" data-spotify="${m.spotifyId}">
      <div class="music-card-cover" onclick="openSpotify('${m.spotifyId}')">
        <div class="cover-placeholder" style="background:linear-gradient(135deg, ${colors[m.id % 10]}22, ${colors[(m.id + 3) % 10]}33)">
          <div class="track-number">${String(m.id).padStart(2, '0')}</div>
          <div class="dx7-icon">♪</div>
        </div>
        <div class="spotify-play-overlay">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#1DB954"><circle cx="12" cy="12" r="12"/><polygon points="9,7 9,17 18,12" fill="white"/></svg>
        </div>
      </div>
      <div class="music-card-info">
        <div class="music-card-title" title="${m.title}">${m.title}</div>
        <div class="music-card-artist">${m.artist}</div>
        <div class="music-card-year">${m.year}</div>
        <div class="music-card-patch">${m.patch}</div>
      </div>
    </div>
  `).join('');
}

// Spotify embed modal
let currentSpotifyId = null;
function openSpotify(trackId) {
    currentSpotifyId = trackId;
    const modal = document.getElementById('spotifyModal');
    const iframe = document.getElementById('spotifyEmbed');
    iframe.src = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`;
    modal.classList.add('active');
}
function closeSpotify() {
    const modal = document.getElementById('spotifyModal');
    const iframe = document.getElementById('spotifyEmbed');
    modal.classList.remove('active');
    setTimeout(() => { iframe.src = ''; }, 300);
}

function renderYouTubeVideos() {
    const grid = document.getElementById('youtubeGrid');
    if (!grid) return;
    grid.innerHTML = youtubeVideos.map(v => `
    <div class="video-card" onclick="openYouTube('${v.id}')">
      <div class="video-thumbnail">
        <img src="https://img.youtube.com/vi/${v.id}/mqdefault.jpg" alt="${v.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;">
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

function openYouTube(videoId) {
    const modal = document.getElementById('youtubeModal');
    const iframe = document.getElementById('youtubeEmbed');
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    modal.classList.add('active');
}
function closeYouTube() {
    const modal = document.getElementById('youtubeModal');
    const iframe = document.getElementById('youtubeEmbed');
    modal.classList.remove('active');
    setTimeout(() => { iframe.src = ''; }, 300);
}

function renderSoundDemo() {
    const grid = document.getElementById('soundDemoGrid');
    if (!grid) return;
    grid.innerHTML = soundSamples.map((s, i) => `
    <div class="sound-sample-card" onclick="playSample(soundSamples[${i}])" style="--sample-color:${s.color}">
      <div class="sound-wave-icon">
        <svg width="32" height="32" viewBox="0 0 32 32">
          <rect x="2" y="12" width="3" height="8" fill="${s.color}" rx="1.5"><animate attributeName="height" values="8;18;8" dur="0.8s" repeatCount="indefinite"/><animate attributeName="y" values="12;7;12" dur="0.8s" repeatCount="indefinite"/></rect>
          <rect x="8" y="8" width="3" height="16" fill="${s.color}" rx="1.5"><animate attributeName="height" values="16;6;16" dur="0.6s" repeatCount="indefinite"/><animate attributeName="y" values="8;13;8" dur="0.6s" repeatCount="indefinite"/></rect>
          <rect x="14" y="5" width="3" height="22" fill="${s.color}" rx="1.5"><animate attributeName="height" values="22;10;22" dur="0.7s" repeatCount="indefinite"/><animate attributeName="y" values="5;11;5" dur="0.7s" repeatCount="indefinite"/></rect>
          <rect x="20" y="9" width="3" height="14" fill="${s.color}" rx="1.5"><animate attributeName="height" values="14;22;14" dur="0.5s" repeatCount="indefinite"/><animate attributeName="y" values="9;5;9" dur="0.5s" repeatCount="indefinite"/></rect>
          <rect x="26" y="11" width="3" height="10" fill="${s.color}" rx="1.5"><animate attributeName="height" values="10;18;10" dur="0.9s" repeatCount="indefinite"/><animate attributeName="y" values="11;7;11" dur="0.9s" repeatCount="indefinite"/></rect>
        </svg>
      </div>
      <div class="sound-sample-name">${s.name}</div>
      <div class="sound-sample-cat">${s.category}</div>
    </div>
  `).join('');
}

function renderArtists() {
    const grid = document.getElementById('artistsGrid');
    if (!grid) return;
    const colors = ['#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#00bcd4', '#009688', '#4caf50', '#ff9800', '#ff5722'];
    grid.innerHTML = artistsData.map((a, i) => `
    <div class="artist-card">
      <div class="artist-avatar" style="background:linear-gradient(135deg, ${colors[i % 9]}15, ${colors[(i + 4) % 9]}25)">
        <span class="artist-initial">${a.initial}</span>
      </div>
      <div class="artist-info">
        <div class="artist-name">${a.name}</div>
        <div class="artist-desc">${a.desc}</div>
        <div class="artist-songs">${a.songs}</div>
      </div>
    </div>
  `).join('');
}

function renderFilms() {
    const grid = document.getElementById('filmsGrid');
    if (!grid) return;
    grid.innerHTML = filmsData.map(f => `
    <div class="film-card">
      <div class="film-year">${f.year}</div>
      <div class="film-title">${f.title}</div>
      <div class="film-composer">${f.composer}</div>
      <div class="film-patch">${f.patch}</div>
    </div>
  `).join('');
}

// === SCROLL ANIMATIONS ===
function initRevealOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// === NAVIGATION ===
function initNav() {
    const nav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 100);
    });
}

// === CHAPTER INDICATOR ===
function initChapterIndicator() {
    const dots = document.querySelectorAll('.chapter-dot');
    const sections = Array.from(dots).map(dot => document.getElementById(dot.dataset.target)).filter(Boolean);
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const target = document.getElementById(dot.dataset.target);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                dots.forEach(d => d.classList.toggle('active', d.dataset.target === id));
            }
        });
    }, { threshold: 0.3 });
    sections.forEach(s => observer.observe(s));
}

// === BACK TO TOP ===
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => { btn.classList.toggle('visible', window.scrollY > 600); });
    btn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

// === CATEGORY TABS ===
function initCategoryTabs() {
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMusic(tab.dataset.cat);
        });
    });
}

// === MODAL CLOSE ON BACKDROP ===
function initModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                if (modal.id === 'spotifyModal') closeSpotify();
                else if (modal.id === 'youtubeModal') closeYouTube();
            }
        });
    });
}

// === FM WAVEFORM CANVAS ===
function initWaveCanvas() {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const cx = canvas.width / 2, cy = canvas.height / 2;
        for (let w = 0; w < 5; w++) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 255, 65, ${0.03 + w * 0.015})`;
            ctx.lineWidth = 1;
            const yOff = cy + (w - 2) * 80, freq = 0.003 + w * 0.001, modFreq = 0.008 + w * 0.003, modAmp = 30 + w * 10, amp = 40 + w * 15;
            for (let x = 0; x < canvas.width; x++) {
                const mod = Math.sin((x * modFreq) + time * (0.5 + w * 0.2)) * modAmp;
                const y = yOff + Math.sin((x * freq) + mod * 0.05 + time * (0.3 + w * 0.1)) * amp;
                x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
        }
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300);
        gradient.addColorStop(0, 'rgba(0, 255, 65, 0.03)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(cx - 300, cy - 300, 600, 600);
        time += 0.02;
        animId = requestAnimationFrame(draw);
    }
    draw();
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { if (!animId) draw(); }
        else { cancelAnimationFrame(animId); animId = null; }
    });
    observer.observe(canvas);
}

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    renderMusic();
    renderYouTubeVideos();
    renderSoundDemo();
    renderArtists();
    renderFilms();
    initRevealOnScroll();
    initNav();
    initChapterIndicator();
    initBackToTop();
    initCategoryTabs();
    initModals();
    initWaveCanvas();
});
