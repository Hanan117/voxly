
    (function () {
      const modeTabs = Array.from(document.querySelectorAll('.mode-tab'));
      const modePanels = Array.from(document.querySelectorAll('.mode-panel'));

      modeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.mode;
          modeTabs.forEach(t => {
            const on = t.dataset.mode === target;
            t.setAttribute('aria-selected', on);
            t.classList.toggle('bg-primary', on);
            t.classList.toggle('text-on-primary', on);
            t.classList.toggle('bg-surface', !on);
            t.classList.toggle('border', !on);
            t.classList.toggle('border-outline', !on);
            t.classList.toggle('text-ink', !on);
          });
          modePanels.forEach(p => p.classList.toggle('hidden', p.id !== 'mode-' + target));
        });
      });

      // Flashcard flip
      const fcFlip = document.getElementById('fc-flip-btn');
      const fcDetails = document.getElementById('fc-details');
      fcFlip.addEventListener('click', () => {
        const hidden = fcDetails.classList.toggle('hidden');
        fcFlip.textContent = hidden ? 'Balik Kartu' : 'Sembunyikan Arti';
      });

      // Multiple Choice feedback
      const mcFeedback = document.getElementById('mc-feedback');
      document.querySelectorAll('.mc-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const ok = btn.dataset.correct === 'true';
          document.querySelectorAll('.mc-opt').forEach(b => {
            b.classList.remove('bg-success', 'text-on-success', 'border-success', 'bg-error', 'text-on-error', 'border-error');
          });
          btn.classList.add(ok ? 'bg-success' : 'bg-error', ok ? 'text-on-success' : 'text-on-error', ok ? 'border-success' : 'border-error');
          mcFeedback.textContent = ok ? 'Benar! Interval review naik ke 3 hari.' : 'Belum tepat. Coba periksa arti kata abundant.';
        });
      });

      // Cloze feedback
      const clozeFeedback = document.getElementById('cloze-feedback');
      document.querySelectorAll('.cloze-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const ok = btn.dataset.correct === 'true';
          document.querySelectorAll('.cloze-opt').forEach(b => {
            b.classList.remove('bg-success', 'text-on-success', 'border-success', 'bg-error', 'text-on-error', 'border-error');
          });
          btn.classList.add(ok ? 'bg-success' : 'bg-error', ok ? 'text-on-success' : 'text-on-error', ok ? 'border-success' : 'border-error');
          clozeFeedback.textContent = ok ? 'Tepat sekali!' : 'Kurang cocok dengan konteks kalimat.';
        });
      });

      // Typing check (Levenshtein <= 1 for >= 5 chars)
      function lev(a, b) {
        const m = a.length, n = b.length;
        const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
        for (let j = 1; j <= n; j++) dp[0][j] = j;
        for (let i = 1; i <= m; i++) {
          for (let j = 1; j <= n; j++) {
            dp[i][j] = a[i - 1] === b[j - 1]
              ? dp[i - 1][j - 1]
              : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
          }
        }
        return dp[m][n];
      }

      const typeInput = document.getElementById('type-input');
      const typeFeedback = document.getElementById('type-feedback');
      document.getElementById('type-form').addEventListener('submit', () => {
        const val = typeInput.value.trim().toLowerCase();
        if (!val) return;
        const d = lev(val, 'abundant');
        if (d === 0) {
          typeFeedback.textContent = 'Sempurna! Ejaan 100% tepat.';
        } else if (d <= 1) {
          typeFeedback.textContent = 'Diterima (toleransi 1 huruf). Ejaan baku: abundant.';
        } else {
          typeFeedback.textContent = 'Belum tepat. Ejaan yang benar: abundant.';
        }
      });

      // Mark hard toggle
      const hardBtn = document.getElementById('mark-hard-btn');
      hardBtn.addEventListener('click', () => {
        const active = hardBtn.classList.toggle('text-ink');
        hardBtn.classList.toggle('border-ink', active);
        hardBtn.querySelector('span:last-child').textContent = active ? 'Ditandai Sulit' : 'Tandai Sulit';
      });
    })();
  