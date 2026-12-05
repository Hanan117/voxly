
    (function () {
      const DETAILS = {
        vocab: {
          tag: 'Pilar 1 · Kosakata',
          title: 'Vocab — 200 Kata Terkurasi',
          desc: '100 kata pemula (CEFR A1–A2) dan 100 kata menengah (CEFR B1–B2) dengan 4 mode latihan: Flashcard + audio Kokoro, Pilihan Ganda, Kalimat Rumpang, dan Ketik Kata.'
        },
        say: {
          tag: 'Pilar 2 · Speaking',
          title: 'Say — Penilaian Pelafalan Otomatis',
          desc: '10 teks bacaan pendek (20–30 detik) dari Simple English Wikipedia. Rekam suara Anda dan dapatkan skor Pronunciation, Fluency, dan Overall beserta highlight kata yang perlu diperbaiki.'
        },
        hear: {
          tag: 'Pilar 3 · Listening',
          title: 'Hear — Diskriminasi Fonem Aktif',
          desc: '20 soal mendengarkan aktif dengan audio Kokoro TTS. Tandai 1–2 kata yang berbeda dari ucapan pembicara dengan sistem skor +1/-1 dan penjelasan perbandingan bunyi.'
        }
      };

      const modal = document.getElementById('pillar-modal');
      const pmTag = document.getElementById('pm-tag');
      const pmTitle = document.getElementById('pm-title');
      const pmDesc = document.getElementById('pm-desc');
      const pmClose = document.getElementById('pm-close');

      function openModal(key) {
        const d = DETAILS[key];
        if (!d) return;
        pmTag.textContent = d.tag;
        pmTitle.textContent = d.title;
        pmDesc.textContent = d.desc;
        modal.classList.remove('hidden');
      }

      document.querySelectorAll('.res-card').forEach(card => {
        card.addEventListener('click', () => openModal(card.dataset.pillar));
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(card.dataset.pillar);
          }
        });
      });

      pmClose.addEventListener('click', () => modal.classList.add('hidden'));
      modal.addEventListener('click', e => {
        if (e.target === modal) modal.classList.add('hidden');
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') modal.classList.add('hidden');
      });
    })();
  