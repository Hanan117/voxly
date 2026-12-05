
    (function () {
      const BOOKS = [
        {
          id: 'vocab-abundant',
          title: 'Abundant & Beyond',
          author: 'Kurasi CEFR B1–B2',
          cat: 'Vocab',
          tier: 'Menengah',
          count: '50 kata',
          level: 'B1–B2',
          score: '4 Mode',
          bg: '#1f4a3a',
          spine: '#163629',
          end: '#efe6d4',
          ink: '#f4f1ea',
          tilt: -16,
          note: 'Kuasai 50 kosakata akademik menengah dengan 4 mode latihan berjenjang: flashcard, pilihan ganda, kalimat rumpang, dan ketik kata.',
          sampleWord: 'abundant',
          samplePhonetic: '/əˈbʌndənt/ · adj.',
          sampleBody: 'Existing in large quantities; more than enough. Arti: berlimpah, sangat banyak.',
          motif: 'circle-grid'
        },
        {
          id: 'say-solar',
          title: 'The Solar System',
          author: 'Simple English Wiki',
          cat: 'Say',
          tier: 'Pemula',
          count: '25 detik',
          level: 'A2',
          score: 'Pronun · Fluency',
          bg: '#f26b1d',
          spine: '#e2641a',
          end: '#141414',
          ink: '#141414',
          tilt: 12,
          note: 'Baca nyaring teks astronomi sederhana dan dapatkan skor otomatis Pronunciation, Fluency, serta Overall.',
          sampleWord: 'Read Aloud #01',
          samplePhonetic: 'Durasi ~25 detik · CC BY-SA 4.0',
          sampleBody: '"The Solar System is made up of the Sun and all the objects that orbit around it, including eight planets."',
          motif: 'orbit-ring'
        },
        {
          id: 'hear-abundant',
          title: 'Abundant vs Abandon',
          author: 'Minimal Pairs Audio',
          cat: 'Hear',
          tier: 'Pemula',
          count: '5 soal',
          level: 'A2–B1',
          score: 'Skor +1 / -1',
          bg: '#f5e72d',
          spine: '#d6c61b',
          end: '#141414',
          ink: '#141414',
          tilt: -8,
          note: 'Latihan mendengar aktif: putar audio maksimal 3x dan tandai 1–2 kata pada teks yang berbeda dari ucapan pembicara.',
          sampleWord: 'Hear Exercise #01',
          samplePhonetic: 'Minimal Pair Focus',
          sampleBody: '"The researcher found [abandon] evidence to support the new climate theory."',
          motif: 'wave-bars'
        },
        {
          id: 'vocab-roots',
          title: 'Everyday Roots',
          author: 'Kurasi CEFR A1–A2',
          cat: 'Vocab',
          tier: 'Pemula',
          count: '50 kata',
          level: 'A1–A2',
          score: '4 Mode',
          bg: '#ecebe6',
          spine: '#cfccc4',
          end: '#1a1a1a',
          ink: '#141414',
          tilt: 15,
          note: 'Fondasi 50 kata kerja dan kata benda harian paling sering muncul dalam percakapan, lengkap dengan audio Kokoro TTS.',
          sampleWord: 'reluctant',
          samplePhonetic: '/rɪˈlʌktənt/ · adj.',
          sampleBody: 'Unwilling and hesitant; disinclined. Arti: enggan, ragu-ragu.',
          motif: 'editorial-lines'
        },
        {
          id: 'say-oceans',
          title: 'Ocean Currents',
          author: 'Simple English Wiki',
          cat: 'Say',
          tier: 'Menengah',
          count: '28 detik',
          level: 'B1',
          score: 'Pronun · Fluency',
          bg: '#efe6d4',
          spine: '#1f4fd6',
          end: '#f26b1d',
          ink: '#141414',
          tilt: -13,
          note: 'Teks bacaan tingkat menengah untuk melatih ritme jeda koma, artikulasi konsonan akhir, dan kelancaran membaca.',
          sampleWord: 'Read Aloud #04',
          samplePhonetic: 'Durasi ~28 detik · CC BY-SA 4.0',
          sampleBody: '"Deep ocean currents move slowly around the Earth and carry warm water from the equator toward the poles."',
          motif: 'horizon-arc'
        },
        {
          id: 'vocab-verbs',
          title: 'Active Verbs',
          author: 'Kurasi CEFR A2–B1',
          cat: 'Vocab',
          tier: 'Pemula',
          count: '50 kata',
          level: 'A2–B1',
          score: '4 Mode',
          bg: '#1d4fd6',
          spine: '#153ba3',
          end: '#f4f1ea',
          ink: '#f4f1ea',
          tilt: 9,
          note: 'Lima puluh kata kerja dinamis dengan dua kalimat contoh kontekstual dan sistem spaced repetition otomatis.',
          sampleWord: 'persuade',
          samplePhonetic: '/pəˈsweɪd/ · verb',
          sampleBody: 'Cause someone to do something through reasoning. Arti: membujuk, meyakinkan.',
          motif: 'diagonal-cut'
        },
        {
          id: 'hear-sheep',
          title: 'Ship or Sheep',
          author: 'Vowel Contrast Lab',
          cat: 'Hear',
          tier: 'Pemula',
          count: '5 soal',
          level: 'A1–A2',
          score: 'Skor +1 / -1',
          bg: '#b81d65',
          spine: '#8a124a',
          end: '#ffe066',
          ink: '#ffffff',
          tilt: -18,
          note: 'Tajamkan telinga membedakan vokal pendek /ɪ/ dan panjang /iː/ di tengah kalimat alami.',
          sampleWord: 'Hear Exercise #07',
          samplePhonetic: 'Vowel Discrimination',
          sampleBody: '"They waited near the [sheep] before the evening ferry arrived at the harbor."',
          motif: 'twin-dots'
        },
        {
          id: 'say-bridges',
          title: 'How Bridges Stand',
          author: 'Simple English Wiki',
          cat: 'Say',
          tier: 'Menengah',
          count: '22 detik',
          level: 'B1',
          score: 'Pronun · Fluency',
          bg: '#f26b3a',
          spine: '#e65832',
          end: '#141414',
          ink: '#141414',
          tilt: 11,
          note: 'Rekam suara hingga 30 detik dan lihat kata mana yang meleset atau terlewat langsung dari mesin OpenPronounce.',
          sampleWord: 'Read Aloud #06',
          samplePhonetic: 'Durasi ~22 detik · CC BY-SA 4.0',
          sampleBody: '"A suspension bridge uses strong steel cables to hold the weight of the roadway across wide rivers."',
          motif: 'arch-pillars'
        },
        {
          id: 'hear-desert',
          title: 'Desert & Dessert',
          author: 'Stress & Rhythm Lab',
          cat: 'Hear',
          tier: 'Menengah',
          count: '5 soal',
          level: 'B1',
          score: 'Skor +1 / -1',
          bg: '#b9b7b2',
          spine: '#8f8d88',
          end: '#141414',
          ink: '#141414',
          tilt: -6,
          note: 'Fokus pada penekanan suku kata (word stress) yang mengubah arti kata dalam satu kalimat.',
          sampleWord: 'Hear Exercise #12',
          samplePhonetic: 'Stress Shift Focus',
          sampleBody: '"After crossing the dry [dessert], the travelers rested under the shade of palm trees."',
          motif: 'step-blocks'
        },
        {
          id: 'vocab-nuance',
          title: 'Nuance & Tone',
          author: 'Kurasi CEFR B1–B2',
          cat: 'Vocab',
          tier: 'Menengah',
          count: '50 kata',
          level: 'B1–B2',
          score: '4 Mode',
          bg: '#c9b8ee',
          spine: '#a995d8',
          end: '#f7d23e',
          ink: '#141414',
          tilt: 17,
          note: 'Kumpulan kata sifat bernuansa halus beserta sinonim, antonim, dan uji ketik Levenshtein.',
          sampleWord: 'scarce',
          samplePhonetic: '/skeəs/ · adj.',
          sampleBody: 'Insufficient for the demand; rare. Arti: langka, jarang ditemukan.',
          motif: 'layered-squares'
        },
        {
          id: 'say-printing',
          title: 'The Printing Press',
          author: 'Simple English Wiki',
          cat: 'Say',
          tier: 'Menengah',
          count: '30 detik',
          level: 'B2',
          score: 'Pronun · Fluency',
          bg: '#121212',
          spine: '#000000',
          end: '#d7ff3a',
          ink: '#f4f1ea',
          tilt: -12,
          note: 'Tantangan membaca teks sejarah dengan gugus konsonan kompleks dan intonasi kalimat majemuk.',
          sampleWord: 'Read Aloud #10',
          samplePhonetic: 'Durasi ~30 detik · CC BY-SA 4.0',
          sampleBody: '"Movable type allowed books to be printed quickly, spreading new ideas across Europe in the fifteenth century."',
          motif: 'grid-matrix'
        },
        {
          id: 'hear-context',
          title: 'Context Clues',
          author: 'Academic Audio Lab',
          cat: 'Hear',
          tier: 'Pemula',
          count: '5 soal',
          level: 'A2–B1',
          score: 'Skor +1 / -1',
          bg: '#f4f0e6',
          spine: '#d8d2c3',
          end: '#d62b20',
          ink: '#141414',
          tilt: 7,
          note: 'Latihan mendeteksi kata pengecoh di akhir paragraf pendek dengan umpan balik Benar, Terlewat, atau Salah Klik.',
          sampleWord: 'Hear Exercise #18',
          samplePhonetic: 'Contextual Listening',
          sampleBody: '"Good notes help students [ignore] complex chapters before their final presentation."',
          motif: 'red-stamp'
        }
      ].map((b, i) => ({ ...b, i, seed: Math.sin(i * 91.7) * 0.5 + 0.5 }));

      function getMotifSvg(motif, ink) {
        const stroke = ink;
        switch (motif) {
          case 'circle-grid':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-85"><circle cx="30" cy="30" r="14" fill="none" stroke="${stroke}" stroke-width="2.5"/><circle cx="70" cy="30" r="14" fill="${stroke}" opacity="0.25"/><circle cx="30" cy="70" r="14" fill="${stroke}" opacity="0.25"/><circle cx="70" cy="70" r="14" fill="none" stroke="${stroke}" stroke-width="2.5"/></svg>`;
          case 'orbit-ring':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-90"><ellipse cx="50" cy="50" rx="38" ry="18" transform="rotate(-24 50 50)" fill="none" stroke="${stroke}" stroke-width="2.5"/><circle cx="50" cy="50" r="10" fill="${stroke}"/></svg>`;
          case 'wave-bars':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-90"><rect x="14" y="38" width="8" height="24" rx="4" fill="${stroke}"/><rect x="30" y="20" width="8" height="60" rx="4" fill="${stroke}"/><rect x="46" y="30" width="8" height="40" rx="4" fill="${stroke}"/><rect x="62" y="14" width="8" height="72" rx="4" fill="${stroke}"/><rect x="78" y="34" width="8" height="32" rx="4" fill="${stroke}"/></svg>`;
          case 'editorial-lines':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-85"><line x1="12" y1="24" x2="88" y2="24" stroke="${stroke}" stroke-width="4"/><line x1="12" y1="44" x2="68" y2="44" stroke="${stroke}" stroke-width="4"/><line x1="12" y1="64" x2="88" y2="64" stroke="${stroke}" stroke-width="4"/><circle cx="78" cy="44" r="6" fill="${stroke}"/></svg>`;
          case 'horizon-arc':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-85"><path d="M12 72 Q50 18 88 72" fill="none" stroke="${stroke}" stroke-width="3"/><line x1="10" y1="72" x2="90" y2="72" stroke="${stroke}" stroke-width="2.5"/></svg>`;
          case 'diagonal-cut':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-90"><polygon points="15,85 85,15 85,85" fill="${stroke}" opacity="0.28"/><line x1="15" y1="85" x2="85" y2="15" stroke="${stroke}" stroke-width="3.5"/></svg>`;
          case 'twin-dots':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-90"><circle cx="34" cy="50" r="18" fill="${stroke}"/><circle cx="66" cy="50" r="18" fill="none" stroke="${stroke}" stroke-width="3"/></svg>`;
          case 'arch-pillars':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-90"><path d="M20 82 V42 A30 30 0 0 1 80 42 V82" fill="none" stroke="${stroke}" stroke-width="3"/><line x1="14" y1="54" x2="86" y2="54" stroke="${stroke}" stroke-width="2.5"/></svg>`;
          case 'step-blocks':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-85"><rect x="14" y="60" width="22" height="22" fill="${stroke}"/><rect x="39" y="40" width="22" height="42" fill="${stroke}" opacity="0.55"/><rect x="64" y="20" width="22" height="62" fill="${stroke}" opacity="0.25"/></svg>`;
          case 'layered-squares':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-85"><rect x="18" y="18" width="44" height="44" fill="none" stroke="${stroke}" stroke-width="2.5"/><rect x="38" y="38" width="44" height="44" fill="${stroke}" opacity="0.25"/></svg>`;
          case 'grid-matrix':
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-90"><rect x="16" y="16" width="28" height="28" fill="#d7ff3a"/><rect x="56" y="16" width="28" height="28" fill="none" stroke="${stroke}" stroke-width="2"/><rect x="16" y="56" width="28" height="28" fill="none" stroke="${stroke}" stroke-width="2"/><rect x="56" y="56" width="28" height="28" fill="${stroke}" opacity="0.4"/></svg>`;
          default:
            return `<svg viewBox="0 0 100 100" class="w-12 h-12 opacity-90"><circle cx="50" cy="50" r="24" fill="#d62b20"/><circle cx="50" cy="50" r="10" fill="#f4f0e6"/></svg>`;
        }
      }

      const stage = document.getElementById('stage');
      const hoverTip = document.getElementById('hover-tip');
      const toastEl = document.getElementById('toast');
      const ctaBtn = document.getElementById('cta-collections');
      const ctaLabel = document.getElementById('cta-label');
      const swOrbit = document.getElementById('sw-orbit');
      const swGrid = document.getElementById('sw-grid');
      const catChips = Array.from(document.querySelectorAll('.cat-chip'));

      // State
      let W = window.innerWidth;
      let H = window.innerHeight;
      let BW = 160;
      let BH = 212;
      let D = 14;
      let layoutMode = 'orbit'; // 'orbit' | 'grid'
      let activeCat = null;
      let focusedIdx = -1;
      let focusTimer = null;
      let sampleOpen = false;
      let phase = 0;
      let phaseV = 0;
      let mx = 0.5;
      let my = 0.5;
      let hoverIdx = -1;
      let dragIdx = -1;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragMoved = false;
      let dragPointerX = 0;
      let dragPointerY = 0;
      let dragVX = 0;
      let dragVY = 0;
      let bgDragging = false;
      let bgLastX = 0;
      let introStart = performance.now();

      function computeDims() {
        W = window.innerWidth;
        H = window.innerHeight;
        if (W < 760) {
          BW = Math.min(W * 0.30, 136);
        } else {
          BW = Math.max(128, Math.min(W * 0.122, 210));
        }
        BH = BW * 1.327;
        D = BW * 0.085;
        document.documentElement.style.setProperty('--w', BW + 'px');
        document.documentElement.style.setProperty('--h', BH + 'px');
        document.documentElement.style.setProperty('--d', D + 'px');
      }
      computeDims();

      // Arc-length parameterized superellipse ring
      const RING_SAMPLES = 720;
      let ringTable = [];
      function buildRingTable() {
        ringTable = [];
        const rx = W < 760 ? 0.5 * W : 0.42 * W;
        const ry = W < 760 ? 0.42 * H : 0.43 * H;
        const cx = W * 0.5;
        const cy = H * 0.53;
        let total = 0;
        let prevX = 0;
        let prevY = 0;
        const pts = [];
        for (let k = 0; k <= RING_SAMPLES; k++) {
          const t = (k / RING_SAMPLES) * Math.PI * 2;
          const ct = Math.cos(t);
          const st = Math.sin(t);
          const x = cx + Math.sign(ct) * Math.pow(Math.abs(ct), 0.5) * rx;
          const y = cy + Math.sign(st) * Math.pow(Math.abs(st), 0.5) * ry;
          if (k > 0) {
            total += Math.hypot(x - prevX, y - prevY);
          }
          pts.push({ x, y, len: total });
          prevX = x;
          prevY = y;
        }
        ringTable = pts.map(p => ({ x: p.x, y: p.y, u: p.len / total }));
      }
      buildRingTable();

      function sampleRing(u) {
        let uu = ((u % 1) + 1) % 1;
        let lo = 0;
        let hi = ringTable.length - 1;
        while (lo < hi - 1) {
          const mid = (lo + hi) >> 1;
          if (ringTable[mid].u <= uu) lo = mid;
          else hi = mid;
        }
        const a = ringTable[lo];
        const b = ringTable[hi];
        const span = Math.max(1e-6, b.u - a.u);
        const f = (uu - a.u) / span;
        return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
      }

      // Create Book DOM + Physics State
      const nodes = BOOKS.map((b, i) => {
        const shadowEl = document.createElement('div');
        shadowEl.className = 'shadow-floor';
        stage.appendChild(shadowEl);

        const el = document.createElement('div');
        el.className = 'book';
        el.dataset.idx = i;
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', `${b.title} — ${b.cat}`);
        el.innerHTML = `
          <div class="b3d">
            <div class="face back" style="background-color:${b.spine};"></div>
            <div class="face spine" style="background-color:${b.spine}; color:${b.ink};">
              <span class="spine-title">${b.title}</span>
            </div>
            <div class="fore-edge"></div>
            <div class="top-edge"></div>
            <div class="bottom-edge"></div>
            <div class="page1">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:calc(var(--w)*0.052);color:#615d56;text-transform:uppercase;letter-spacing:0.06em;font-weight:600;">
                <span>${b.cat}</span>
                <span>${b.level}</span>
              </div>
              <div style="margin:auto 0;">
                <div style="font-family:'Inter Tight',sans-serif;font-weight:700;font-size:calc(var(--w)*0.095);line-height:1.08;margin-bottom:calc(var(--w)*0.04);">${b.sampleWord}</div>
                <div style="font-size:calc(var(--w)*0.052);color:#615d56;margin-bottom:calc(var(--w)*0.05);">${b.samplePhonetic}</div>
                <div style="font-size:calc(var(--w)*0.058);line-height:1.4;color:#141414;">${b.sampleBody}</div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:calc(var(--w)*0.048);color:#615d56;border-top:1px solid rgba(20,20,20,0.1);padding-top:calc(var(--w)*0.04);">
                <span>${b.count}</span>
                <span>${b.score}</span>
              </div>
            </div>
            <div class="face front">
              <div class="cv" style="background-color:${b.bg}; color:${b.ink};">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:calc(var(--w)*0.055);font-weight:600;letter-spacing:0.05em;text-transform:uppercase;opacity:0.8;">
                  <span>${b.cat}</span>
                  <span>${b.level}</span>
                </div>
                <div style="margin:auto 0;display:flex;flex-direction:column;gap:calc(var(--w)*0.05);">
                  ${getMotifSvg(b.motif, b.ink)}
                  <div style="font-family:'Inter Tight',sans-serif;font-weight:700;font-size:calc(var(--w)*0.115);line-height:0.98;letter-spacing:-0.03em;">${b.title}</div>
                </div>
                <div style="font-size:calc(var(--w)*0.052);opacity:0.75;font-weight:500;">${b.author}</div>
              </div>
              <div class="inside" style="background-color:${b.end}; color:${b.end === '#141414' || b.end === '#1a1a1a' ? '#f4f1ea' : '#141414'};">
                <span style="font-size:calc(var(--w)*0.052);opacity:0.7;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">Voxly · ${b.cat}</span>
              </div>
            </div>
          </div>
        `;
        stage.appendChild(el);

        return {
          book: b,
          el,
          shadowEl,
          p: { x: W * 0.5, y: H * 0.48, z: 0, rx: 0, ry: 0, rz: b.tilt, s: 0.15, o: 0, open: 0 },
          v: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 0, o: 0, open: 0 },
          active: true
        };
      });

      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.style.opacity = '1';
        toastEl.style.transform = 'translate(-50%, 0)';
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => {
          toastEl.style.opacity = '0';
          toastEl.style.transform = 'translate(-50%, 8px)';
        }, 2100);
      }

      // Filtering
      function applyFilters() {
        nodes.forEach(n => {
          const b = n.book;
          n.active = !activeCat || (activeCat === 'Pemula' ? b.tier === 'Pemula' : b.cat === activeCat);
        });
      }

      catChips.forEach(chip => {
        chip.addEventListener('click', () => {
          const cat = chip.dataset.cat;
          activeCat = activeCat === cat ? null : cat;
          catChips.forEach(c => {
            const on = c.dataset.cat === activeCat;
            c.setAttribute('aria-pressed', on ? 'true' : 'false');
            c.classList.toggle('bg-primary', on);
            c.classList.toggle('text-on-primary', on);
            c.classList.toggle('border-primary', on);
            c.classList.toggle('bg-surface/90', !on);
            c.classList.toggle('text-on-surface', !on);
            c.classList.toggle('border-outline', !on);
            const cnt = c.querySelector('.chip-count');
            if (cnt) {
              cnt.classList.toggle('text-mute', !on);
              cnt.classList.toggle('opacity-70', on);
            }
          });
          applyFilters();
        });
      });

      // Layout toggle
      function setLayoutMode(mode) {
        layoutMode = mode;
        const isGrid = mode === 'grid';
        document.body.classList.toggle('grid-mode', isGrid);
        ctaLabel.textContent = isGrid ? 'Kembali ke Orbit' : 'Lihat Semua Modul';
        swOrbit.setAttribute('aria-selected', !isGrid);
        swGrid.setAttribute('aria-selected', isGrid);
        swOrbit.classList.toggle('bg-primary', !isGrid);
        swOrbit.classList.toggle('text-on-primary', !isGrid);
        swOrbit.classList.toggle('text-mute', isGrid);
        swGrid.classList.toggle('bg-primary', isGrid);
        swGrid.classList.toggle('text-on-primary', isGrid);
        swGrid.classList.toggle('text-mute', !isGrid);
        nodes.forEach(n => {
          n.v.rz += (Math.random() - 0.5) * 280;
          n.v.z += 160 + Math.random() * 140;
        });
      }

      ctaBtn.addEventListener('click', () => setLayoutMode(layoutMode === 'orbit' ? 'grid' : 'orbit'));
      swOrbit.addEventListener('click', () => setLayoutMode('orbit'));
      swGrid.addEventListener('click', () => setLayoutMode('grid'));

      // Mini book flip + shuffle
      let miniIdx = 0;
      let miniFlipped = false;
      const miniFront = document.getElementById('mini-front');
      const miniBack = document.getElementById('mini-back');
      const miniBookEl = document.getElementById('mini-book');
      const miniTrigger = document.getElementById('mini-book-trigger');

      function paintMiniFace(el, b) {
        el.style.backgroundColor = b.bg;
        el.style.color = b.ink;
        el.innerHTML = `<span style="font-size:6px;font-weight:700;text-transform:uppercase;">${b.cat}</span><span style="font-family:'Inter Tight',sans-serif;font-size:7px;font-weight:700;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;display:block;">${b.title.split(' ')[0]}</span>`;
      }
      paintMiniFace(miniFront, BOOKS[0]);
      paintMiniFace(miniBack, BOOKS[1]);

      setInterval(() => {
        miniIdx = (miniIdx + 1) % BOOKS.length;
        miniFlipped = !miniFlipped;
        if (miniFlipped) paintMiniFace(miniBack, BOOKS[miniIdx]);
        else paintMiniFace(miniFront, BOOKS[miniIdx]);
        miniBookEl.style.transform = `rotateY(${miniFlipped ? 180 : 0}deg)`;
      }, 2600);

      function shuffleModules() {
        nodes.forEach(n => {
          n.book.tilt = (Math.random() - 0.5) * 32;
          n.v.rz += (Math.random() - 0.5) * 380;
          n.v.z += 220;
        });
        phaseV += 1.4;
        showToast('Modul diacak');
      }
      miniTrigger.addEventListener('click', shuffleModules);
      miniTrigger.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shuffleModules(); }
      });

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          if (focusedIdx !== -1) closeFocus();
        } else if (focusedIdx !== -1 && e.key === 'ArrowRight') {
          stepFocus(1);
        } else if (focusedIdx !== -1 && e.key === 'ArrowLeft') {
          stepFocus(-1);
        }
      });

      // Focus View
      const fpEyebrow = document.getElementById('fp-eyebrow');
      const fpTitle = document.getElementById('fp-title');
      const fpAuthor = document.getElementById('fp-author');
      const fpCount = document.getElementById('fp-count');
      const fpLevel = document.getElementById('fp-level');
      const fpScore = document.getElementById('fp-score');
      const fpNote = document.getElementById('fp-note');
      const fpSampleBtn = document.getElementById('fp-sample-btn');
      const fpSampleLabel = document.getElementById('fp-sample-label');

      function openFocus(idx) {
        focusedIdx = idx;
        sampleOpen = true;
        const b = BOOKS[idx];
        document.body.classList.add('focus-mode');
        hoverTip.style.opacity = '0';

        fpEyebrow.textContent = `${b.cat.toUpperCase()} · ${b.tier.toUpperCase()}`;
        fpTitle.textContent = b.title;
        fpAuthor.textContent = `oleh ${b.author}`;
        fpCount.textContent = b.count;
        fpLevel.textContent = b.level;
        fpScore.textContent = b.score;
        fpNote.textContent = b.note;
        fpSampleLabel.textContent = 'Tutup Sampul';

        clearTimeout(focusTimer);
        nodes.forEach((n, i) => {
          if (i !== idx) n.p.open = 0;
        });
        focusTimer = setTimeout(() => {
          if (focusedIdx === idx) sampleOpen = true;
        }, 650);
      }

      function closeFocus() {
        focusedIdx = -1;
        sampleOpen = false;
        clearTimeout(focusTimer);
        document.body.classList.remove('focus-mode');
      }

      function stepFocus(dir) {
        const activeList = nodes.filter(n => n.active).map(n => n.book.i);
        if (!activeList.length) return;
        const pos = activeList.indexOf(focusedIdx);
        const nextPos = (pos + dir + activeList.length) % activeList.length;
        openFocus(activeList[nextPos]);
      }

      document.getElementById('fp-close').addEventListener('click', closeFocus);
      document.getElementById('fp-prev').addEventListener('click', () => stepFocus(-1));
      document.getElementById('fp-next').addEventListener('click', () => stepFocus(1));

      fpSampleBtn.addEventListener('click', () => {
        sampleOpen = !sampleOpen;
        fpSampleLabel.textContent = sampleOpen ? 'Tutup Sampul' : 'Buka Pratinjau';
      });

      // Pointer Events
      const throwToasts = ['Lemparan bagus.', 'Selalu kembali ke orbit.', 'Gravitasi: opsional.'];
      let toastCounter = 0;

      nodes.forEach((n, idx) => {
        n.el.addEventListener('pointerenter', () => {
          if (focusedIdx !== -1 || dragIdx !== -1) return;
          hoverIdx = idx;
          hoverTip.textContent = `${n.book.title} — ${n.book.cat}`;
          hoverTip.style.opacity = '1';
        });
        n.el.addEventListener('pointerleave', () => {
          if (hoverIdx === idx) {
            hoverIdx = -1;
            hoverTip.style.opacity = '0';
          }
        });
        n.el.addEventListener('pointerdown', e => {
          e.stopPropagation();
          if (focusedIdx !== -1) {
            if (idx === focusedIdx) {
              sampleOpen = !sampleOpen;
              fpSampleLabel.textContent = sampleOpen ? 'Tutup Sampul' : 'Buka Pratinjau';
            }
            return;
          }
          dragIdx = idx;
          dragStartX = e.clientX;
          dragStartY = e.clientY;
          dragPointerX = e.clientX;
          dragPointerY = e.clientY;
          dragVX = 0;
          dragVY = 0;
          dragMoved = false;
          n.el.setPointerCapture(e.pointerId);
          hoverTip.style.opacity = '0';
        });
        n.el.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openFocus(idx);
          }
        });
      });

      window.addEventListener('pointermove', e => {
        mx = e.clientX / Math.max(1, W);
        my = e.clientY / Math.max(1, H);
        if (hoverIdx >= 0 && dragIdx === -1 && focusedIdx === -1) {
          hoverTip.style.left = (e.clientX + 14) + 'px';
          hoverTip.style.top = (e.clientY - 12) + 'px';
        }
        if (dragIdx >= 0) {
          const dx = e.clientX - dragPointerX;
          const dy = e.clientY - dragPointerY;
          dragVX = dx;
          dragVY = dy;
          dragPointerX = e.clientX;
          dragPointerY = e.clientY;
          if (Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) > 6) {
            dragMoved = true;
          }
        } else if (bgDragging && focusedIdx === -1 && layoutMode === 'orbit') {
          const dx = e.clientX - bgLastX;
          bgLastX = e.clientX;
          phaseV -= dx * 0.0022;
        }
      });

      window.addEventListener('pointerup', () => {
        if (dragIdx >= 0) {
          const n = nodes[dragIdx];
          if (!dragMoved) {
            openFocus(dragIdx);
          } else {
            n.v.x = dragVX * 60;
            n.v.y = dragVY * 60;
            showToast(throwToasts[toastCounter++ % throwToasts.length]);
          }
          dragIdx = -1;
        }
        bgDragging = false;
      });

      stage.addEventListener('pointerdown', e => {
        if (e.target === stage) {
          if (focusedIdx !== -1) {
            closeFocus();
            return;
          }
          bgDragging = true;
          bgLastX = e.clientX;
        }
      });

      window.addEventListener('wheel', e => {
        if (focusedIdx !== -1 || layoutMode !== 'orbit') return;
        phaseV += e.deltaY * 0.00009;
      }, { passive: true });

      window.addEventListener('resize', () => {
        computeDims();
        buildRingTable();
      });

      // Spring Physics Loop (4 substeps, dt <= 0.033)
      const STIFF = { x: 120, y: 120, z: 140, rx: 160, ry: 160, rz: 120, s: 170, o: 90, open: 110 };
      const DAMP = { x: 17, y: 17, z: 20, rx: 18, ry: 18, rz: 15, s: 21, o: 19, open: 20 };

      let lastT = performance.now();
      function tick(now) {
        const rawDt = (now - lastT) / 1000;
        lastT = now;
        const dt = Math.min(0.033, Math.max(0.001, rawDt));
        const subDt = dt / 4;
        const elapsed = (now - introStart) / 1000;

        if (layoutMode === 'orbit' && focusedIdx === -1) {
          phase += (0.035 + phaseV) * dt;
          phaseV *= 0.93;
        }

        const activeNodes = nodes.filter(n => n.active);
        const activeCount = Math.max(1, activeNodes.length);

        nodes.forEach((n, idx) => {
          const b = n.book;
          const isReleased = elapsed > 0.25 + idx * 0.07;

          let tx = W * 0.5;
          let ty = H * 0.48;
          let tz = 0;
          let trx = (my - 0.5) * -16;
          let tryy = (mx - 0.5) * 22;
          let trz = b.tilt;
          let ts = 1;
          let to = 1;
          let topen = 0;

          if (!isReleased) {
            ts = 0.15;
            to = 0;
          } else if (focusedIdx !== -1) {
            if (idx === focusedIdx) {
              ts = W < 760 ? Math.min(1.15, (0.34 * H) / BH) : Math.min(1.55, (0.54 * H) / BH);
              tx = W < 760 ? W * 0.5 : Math.max(BW * ts * 0.65 + 30, 0.44 * W - (BW * ts) / 2);
              ty = W < 760 ? H * 0.31 : H * 0.5;
              tz = 120;
              trz = 0;
              trx = (my - 0.5) * -6;
              tryy = -12 + (mx - 0.5) * 8;
              topen = sampleOpen && (now - (focusTimer ? 0 : now)) ? 0.92 : (sampleOpen ? 0.92 : 0.06);
              to = 1;
            } else {
              const ang = Math.atan2(n.p.y - H * 0.5, n.p.x - W * 0.5);
              tx = W * 0.5 + Math.cos(ang) * W * 0.72;
              ty = H * 0.5 + Math.sin(ang) * H * 0.72;
              to = 0;
              ts = 0.7;
            }
          } else if (!n.active) {
            tx = n.p.x;
            ty = H + 1.2 * BH;
            trz = b.tilt + 24;
            to = 0;
          } else if (layoutMode === 'grid') {
            const cols = W < 760 ? 3 : 6;
            const rows = Math.ceil(activeCount / cols);
            const activeRank = activeNodes.indexOf(n);
            const col = activeRank % cols;
            const row = Math.floor(activeRank / cols);
            ts = Math.min(0.78, (0.24 * H) / BH);
            const cellW = BW * ts * 1.32;
            const cellH = BH * ts * 1.26;
            const gridW = (cols - 1) * cellW;
            const gridH = (rows - 1) * cellH;
            tx = W * 0.5 - gridW / 2 + col * cellW + (mx - 0.5) * -14;
            ty = H * 0.66 - gridH / 2 + row * cellH + (my - 0.5) * -10;
            trz = b.tilt * 0.25;
            tz = 0;
            to = 1;
          } else {
            const activeRank = activeNodes.indexOf(n);
            const u = phase / (Math.PI * 2) + activeRank / activeCount;
            const pt = sampleRing(u);
            const depth = 0.6 + b.seed * 0.8;

            tx = pt.x + (mx - 0.5) * -38 * depth;
            ty = pt.y + (my - 0.5) * -26 * depth + Math.sin(elapsed * 0.7 + idx * 1.7) * 5;
            trz = b.tilt + Math.sin(elapsed * 0.5 + idx) * 2.2;

            // Top clearance
            const dxCenter = Math.abs(tx - W * 0.5);
            if (ty < H * 0.5 && dxCenter < 0.2 * W) {
              const factor = 1 - dxCenter / (0.2 * W);
              ty -= factor * (0.17 * H + 0.35 * BH);
              ts *= 1 - 0.25 * factor;
            }

            // Cursor repel
            const ptrX = mx * W;
            const ptrY = my * H;
            const dist = Math.hypot(tx - ptrX, ty - ptrY);
            if (dist < 1.25 * BW && dist > 1 && hoverIdx !== idx) {
              const push = (1 - dist / (1.25 * BW)) * 0.35 * BW;
              tx += ((tx - ptrX) / dist) * push;
              ty += ((ty - ptrY) / dist) * push;
            }

            if (hoverIdx === idx) {
              tz = 70;
              ts *= 1.07;
              trz *= 0.45;
              topen = 0.06;
            }
          }

          if (dragIdx === idx) {
            n.p.x = dragPointerX;
            n.p.y = dragPointerY;
            n.p.z = 110;
            n.p.s = 1.1;
            n.p.rz = b.tilt + dragVX * 2.2;
            n.p.ry = dragVX * 3;
            n.p.rx = -dragVY * 3;
          } else {
            for (let s = 0; s < 4; s++) {
              const keys = ['x', 'y', 'z', 'rx', 'ry', 'rz', 's', 'o', 'open'];
              const targets = { x: tx, y: ty, z: tz, rx: trx, ry: tryy, rz: trz, s: ts, o: to, open: topen };
              for (let k = 0; k < keys.length; k++) {
                const key = keys[k];
                const acc = (targets[key] - n.p[key]) * STIFF[key] - n.v[key] * DAMP[key];
                n.v[key] += acc * subDt;
                n.p[key] += n.v[key] * subDt;
              }
            }
          }

          n.el.style.transform = `translate3d(${n.p.x - BW / 2}px, ${n.p.y - BH / 2}px, ${n.p.z}px) rotateZ(${n.p.rz}deg) rotateX(${n.p.rx}deg) rotateY(${n.p.ry}deg) scale(${n.p.s})`;
          n.el.style.opacity = Math.max(0, Math.min(1, n.p.o));
          n.el.style.zIndex = String(Math.round(n.p.z + 500));
          n.el.style.setProperty('--open', Math.max(0, Math.min(1, n.p.open)));
          n.el.style.setProperty('--gx', (n.p.ry / 25).toFixed(3));

          const shOff = 14 + Math.max(0, n.p.z) * 0.25;
          n.shadowEl.style.transform = `translate3d(${n.p.x}px, ${n.p.y + shOff}px, 0) rotateZ(${n.p.rz}deg) scale(${n.p.s * (1 + Math.max(0, n.p.z) * 0.0012)})`;
          n.shadowEl.style.opacity = String(Math.max(0, Math.min(0.42, n.p.o * (0.34 - n.p.z * 0.001))));
        });

        requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    })();
  