
    (function () {
      const CHANGED = { 3: { displayed: 'abandon', original: 'abundant' } };
      let playsLeft = 3;

      const playBtn = document.getElementById('hear-play-btn');
      const playLabel = document.getElementById('hear-play-label');
      playBtn.addEventListener('click', () => {
        if (playsLeft <= 0) return;
        playsLeft -= 1;
        if (playsLeft === 0) {
          playLabel.textContent = 'Batas putar habis (0x)';
          playBtn.disabled = true;
        } else {
          playLabel.textContent = `Putar Audio (${playsLeft}x tersisa)`;
        }
      });

      const words = Array.from(document.querySelectorAll('.hear-word'));
      const counter = document.getElementById('hear-counter');
      const submitBtn = document.getElementById('hear-submit-btn');

      function updateCounter() {
        const count = words.filter(w => w.getAttribute('aria-pressed') === 'true').length;
        counter.textContent = `Anda menandai: ${count} kata`;
        submitBtn.disabled = count === 0;
      }

      words.forEach(w => {
        w.addEventListener('click', () => {
          const on = w.getAttribute('aria-pressed') === 'true';
          w.setAttribute('aria-pressed', !on);
          w.classList.toggle('bg-highlight', !on);
          w.classList.toggle('text-on-highlight', !on);
          w.classList.toggle('font-medium', !on);
          updateCounter();
        });
      });

      const scoreBadge = document.getElementById('hear-score-badge');
      const feedbackRows = document.getElementById('hear-feedback-rows');
      submitBtn.addEventListener('click', () => {
        const selected = words.filter(w => w.getAttribute('aria-pressed') === 'true').map(w => Number(w.dataset.idx));
        let raw = 0;
        const rows = [];

        Object.keys(CHANGED).forEach(k => {
          const idx = Number(k);
          const hit = selected.includes(idx);
          if (hit) raw += 1;
          rows.push({
            disp: CHANGED[idx].displayed,
            orig: CHANGED[idx].original,
            picked: hit ? 'Ditandai' : 'Tidak',
            status: hit ? 'Benar (+1)' : 'Terlewat',
            cls: hit ? 'bg-success text-on-success' : 'bg-warning text-on-warning'
          });
        });

        selected.forEach(idx => {
          if (!CHANGED[idx]) {
            raw -= 1;
            const txt = words[idx].textContent;
            rows.push({
              disp: txt,
              orig: txt,
              picked: 'Ditandai',
              status: 'Salah klik (-1)',
              cls: 'bg-error text-on-error'
            });
          }
        });

        const finalScore = Math.max(raw, 0);
        scoreBadge.textContent = `Skor: ${finalScore}`;
        feedbackRows.innerHTML = rows.map(r => `
          <tr>
            <td class="py-gutter-sm px-gutter-sm sm:px-gutter-md font-medium text-ink">${r.disp}</td>
            <td class="py-gutter-sm px-gutter-sm sm:px-gutter-md text-ink">${r.orig}</td>
            <td class="py-gutter-sm px-gutter-sm sm:px-gutter-md text-ink">${r.picked}</td>
            <td class="py-gutter-sm px-gutter-sm sm:px-gutter-md"><span class="inline-flex whitespace-nowrap px-2 py-0.5 rounded-full ${r.cls} font-label text-label-sm">${r.status}</span></td>
          </tr>
        `).join('');
      });
    })();
  