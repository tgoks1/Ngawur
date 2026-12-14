(() => {
  'use strict';

  const chapters = Array.from(document.querySelectorAll('.chapter'));
  const dots = Array.from(document.querySelectorAll('.progress-dot'));
  const chapterNumber = document.getElementById('chapterNumber');
  const chapterName = document.getElementById('chapterName');
  const previousButton = document.getElementById('previousButton');
  const nextButton = document.getElementById('nextButton');
  const restartButton = document.getElementById('restartButton');
  const music = document.getElementById('backgroundMusic');
  const soundButton = document.getElementById('soundButton');
  const soundLabel = document.getElementById('soundLabel');

  let currentChapter = 0;

  function showChapter(index) {
    currentChapter = Math.max(0, Math.min(index, chapters.length - 1));

    chapters.forEach((chapter, i) => {
      chapter.classList.toggle('active', i === currentChapter);
      chapter.setAttribute('aria-hidden', String(i !== currentChapter));
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentChapter);
      dot.setAttribute('aria-current', i === currentChapter ? 'step' : 'false');
    });

    const number = String(currentChapter + 1).padStart(2, '0');
    const total = String(chapters.length).padStart(2, '0');
    chapterNumber.textContent = `${number} — ${total}`;
    chapterName.textContent = chapters[currentChapter].dataset.name;
    previousButton.disabled = currentChapter === 0;
    nextButton.disabled = currentChapter === chapters.length - 1;
  }

  previousButton.addEventListener('click', () => showChapter(currentChapter - 1));
  nextButton.addEventListener('click', () => showChapter(currentChapter + 1));
  restartButton.addEventListener('click', () => showChapter(0));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showChapter(i)));

  document.querySelectorAll('.next-button').forEach(button => {
    button.addEventListener('click', () => showChapter(currentChapter + 1));
  });

  // Navigasi keyboard untuk laptop/desktop.
  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showChapter(currentChapter + 1);
    if (event.key === 'ArrowLeft') showChapter(currentChapter - 1);
  });

  soundButton.addEventListener('click', async () => {
    const source = music.querySelector('source');
    if (!source || !source.getAttribute('src') || source.getAttribute('src') === 'URL_MUSIK_MP3') {
      alert('Tambahkan link MP3 langsung pada URL_MUSIK_MP3 di index.html terlebih dahulu.');
      return;
    }

    if (music.paused) {
      try {
        await music.play();
        soundLabel.textContent = 'SOUND ON';
        soundButton.textContent = 'Ⅱ';
        soundButton.setAttribute('aria-label', 'Jeda musik');
      } catch (error) {
        alert('Musik gagal diputar. Periksa link MP3 dan koneksi internet.');
      }
    } else {
      music.pause();
      soundLabel.textContent = 'SOUND OFF';
      soundButton.textContent = '♫';
      soundButton.setAttribute('aria-label', 'Putar musik');
    }
  });

  // Efek dekoratif ringan.
  function createFloatingSymbol() {
    const symbol = document.createElement('span');
    symbol.className = 'floating';
    symbol.textContent = Math.random() > 0.5 ? '♡' : '✦';
    symbol.style.setProperty('--x', `${Math.random() * 96}vw`);
    symbol.style.fontSize = `${12 + Math.random() * 12}px`;
    document.body.appendChild(symbol);
    window.setTimeout(() => symbol.remove(), 6100);
  }

  window.setInterval(createFloatingSymbol, 1800);
  showChapter(0);
})();
