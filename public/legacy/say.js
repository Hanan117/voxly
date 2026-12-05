
    (function () {
      const TEXTS = {
        solar: {
          title: 'The Solar System',
          meta: 'A2 · ~25 detik',
          html: 'The Solar System is made up of the Sun and all the objects that <mark class="bg-error text-on-error px-1.5 py-0.5 rounded-sm font-medium">orbit</mark> around it, including eight planets and many smaller moons.'
        },
        oceans: {
          title: 'Ocean Currents',
          meta: 'B1 · ~28 detik',
          html: 'Deep ocean currents move slowly around the Earth and carry warm water from the <mark class="bg-error text-on-error px-1.5 py-0.5 rounded-sm font-medium">equator</mark> toward the colder poles.'
        },
        bridges: {
          title: 'How Bridges Stand',
          meta: 'B1 · ~22 detik',
          html: 'A suspension bridge uses strong steel cables to hold the weight of the roadway across wide rivers and deep valleys.'
        },
        printing: {
          title: 'The Printing Press',
          meta: 'B2 · ~30 detik',
          html: 'Movable type allowed books to be printed quickly, spreading new scientific and cultural ideas across Europe in the fifteenth century.'
        }
      };

      const sayTitle = document.getElementById('say-title');
      const sayMeta = document.getElementById('say-meta');
      const sayPassage = document.getElementById('say-passage');
      const btns = Array.from(document.querySelectorAll('.say-text-btn'));

      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const t = TEXTS[btn.dataset.text];
          if (!t) return;
          sayTitle.textContent = t.title;
          sayMeta.textContent = t.meta;
          sayPassage.innerHTML = t.html;
          btns.forEach(b => {
            const on = b === btn;
            b.classList.toggle('bg-primary', on);
            b.classList.toggle('text-on-primary', on);
            b.classList.toggle('bg-paper', !on);
            b.classList.toggle('border', !on);
            b.classList.toggle('border-outline', !on);
            b.classList.toggle('text-ink', !on);
          });
        });
      });

      // Simulated Record / Stop toggle
      const recBtn = document.getElementById('say-rec-btn');
      const recIcon = document.getElementById('say-rec-icon');
      const recLabel = document.getElementById('say-rec-label');
      const playBtn = document.getElementById('say-play-btn');
      const sayStatus = document.getElementById('say-status');
      let recording = false;

      recBtn.addEventListener('click', () => {
        recording = !recording;
        if (recording) {
          recIcon.textContent = 'stop';
          recLabel.textContent = 'Stop Rekaman';
          recBtn.classList.remove('bg-primary', 'text-on-primary');
          recBtn.classList.add('bg-error', 'text-on-error');
          sayStatus.textContent = 'Merekam… 00:08 / 00:30';
          playBtn.classList.add('hidden');
        } else {
          recIcon.textContent = 'mic';
          recLabel.textContent = 'Rekam Ulang';
          recBtn.classList.remove('bg-error', 'text-on-error');
          recBtn.classList.add('bg-primary', 'text-on-primary');
          sayStatus.textContent = 'Menyiapkan mesin penilaian…';
          playBtn.classList.remove('hidden');
          setTimeout(() => {
            sayStatus.textContent = 'Selesai dinilai (1.8 dtk)';
          }, 900);
        }
      });
    })();
  