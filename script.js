// Generate colorful lilies along the path
const liliesContainer = document.getElementById('lilies-container');
const lilyColors = [
  'assets/lily-pink.jpg',
  'assets/lily-white.jpg',
  'assets/lily-purple.jpg',
  'assets/lily-yellow.jpg'
];

function createLilies() {
  const count = 40;
  for (let i = 0; i < count; i++) {
    const lily = document.createElement('div');
    lily.className = 'lily';
    const color = lilyColors[Math.floor(Math.random() * lilyColors.length)];
    lily.style.backgroundImage = `url('${color}')`;
    
    // Path-like distribution
    const progress = i / count;
    const x = 10 + Math.sin(progress * Math.PI * 3) * 30 + Math.random() * 20;
    const y = progress * 90 + Math.random() * 5;
    
    lily.style.left = `${x}%`;
    lily.style.top = `${y}%`;
    lily.style.transform = `rotate(${Math.random() * 30 - 15}deg) scale(${0.7 + Math.random() * 0.6})`;
    
    liliesContainer.appendChild(lily);
  }
}

createLilies();

// Scroll phrases
const phrases = document.querySelectorAll('.phrase');
const pathSection = document.getElementById('path');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const pathHeight = pathSection.offsetHeight - window.innerHeight;
  const progress = Math.min(Math.max(scrollTop / pathHeight, 0), 1);
  
  const index = Math.floor(progress * phrases.length);
  
  phrases.forEach((p, i) => {
    p.classList.toggle('active', i === index);
  });
});

// Vinyl Player
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const vinyl = document.getElementById('vinyl');
const tonearm = document.getElementById('tonearm');
let isPlaying = false;

playBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    vinyl.classList.remove('playing');
    tonearm.classList.remove('playing');
    playBtn.textContent = '▶ Reproducir';
  } else {
    audio.play();
    vinyl.classList.add('playing');
    tonearm.classList.add('playing');
    playBtn.textContent = '❚❚ Pausar';
  }
  isPlaying = !isPlaying;
});

audio.addEventListener('ended', () => {
  vinyl.classList.remove('playing');
  tonearm.classList.remove('playing');
  playBtn.textContent = '▶ Reproducir';
  isPlaying = false;
});

// Album Gallery
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
const photos = [];

// Load all 27 photos
for (let i = 1; i <= 27; i++) {
  const num = i.toString().padStart(2, '0');
  photos.push(`public/images/photo${num}.jpg`);
}

photos.forEach((src, index) => {
  const item = document.createElement('div');
  item.className = 'gallery-item';
  const img = document.createElement('img');
  img.src = src;
  img.alt = `Momento ${index + 1}`;
  img.loading = 'lazy';
  item.appendChild(img);
  
  item.addEventListener('click', () => {
    currentIndex = index;
    openLightbox(src);
  });
  
  gallery.appendChild(item);
});

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add('active');
}

function closeLightbox() {
  lightbox.classList.remove('active');
}

function showPrev() {
  currentIndex = (currentIndex - 1 + photos.length) % photos.length;
  lightboxImg.src = photos[currentIndex];
}

function showNext() {
  currentIndex = (currentIndex + 1) % photos.length;
  lightboxImg.src = photos[currentIndex];
}

closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', showPrev);
nextBtn.addEventListener('click', showNext);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// Smooth scroll for better experience
document.documentElement.style.scrollBehavior = 'smooth';
