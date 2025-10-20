const audio = document.getElementById('audio');
const cd = document.getElementById('cd');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const trackName = document.getElementById('trackName');

const songs = [
  { name: 'Liberdade Provisória', artist: 'Henrique & Juliano', file: 'musica1.mp3' },
  { name: 'Louca de Saudade', artist: 'Jorge & Mateus', file: 'musica2.mp3' },
  { name: 'Só Falta Cê Prestar', artist: 'Grelo', file: 'musica3.mp3' },
  { name: 'Paredões', artist: 'Grelo & Henrique & Juliano', file: 'musica4.mp3' }
];

let currentSong = 0;

function loadSong(index) {
  audio.src = `musicas/${songs[index].file}`;
  trackName.textContent = `${songs[index].name} - ${songs[index].artist}`;
}

function playPause() {
  if (audio.paused) {
    audio.play();
    cd.classList.add('playing');
    playBtn.textContent = '⏸️';
  } else {
    audio.pause();
    cd.classList.remove('playing');
    playBtn.textContent = '▶️';
  }
}

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  audio.play();
  cd.classList.add('playing');
  playBtn.textContent = '⏸️';
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  audio.play();
  cd.classList.add('playing');
  playBtn.textContent = '⏸️';
}

function playSong(index) {
  currentSong = index;
  loadSong(index);
  audio.play();
  cd.classList.add('playing');
  playBtn.textContent = '⏸️';
}

audio.addEventListener('ended', nextSong);
playBtn.addEventListener('click', playPause);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

loadSong(currentSong);
