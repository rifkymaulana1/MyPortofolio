const navToggle = document.getElementById('navToggle');
const navigation = document.getElementById('mainNav');
const themeToggle = document.getElementById('themeToggle');
const modal = document.getElementById('modalSertifikat');
const modalTitle = document.getElementById('modalTitle');
const modalImg = document.getElementById('modalImg');
const typingText = document.getElementById('typingText');

const certImages = {
  web: 'https://via.placeholder.com/800x500?text=Sertifikat+Web+Development',
  uiux: 'https://via.placeholder.com/800x500?text=Sertifikat+UI%2FUX+Design',
  js: 'https://via.placeholder.com/800x500?text=Sertifikat+JavaScript+Advanced'
};

const typingPhrases = ['UI/UX Design', 'Frontend Development', 'Animasi Interaktif', 'Website Responsif'];
const githubUsername = 'octocat';
let typingIndex = 0;
let charIndex = 0;
let typingForward = true;

function updateTyping() {
  const currentText = typingPhrases[typingIndex];
  if (typingForward) {
    charIndex += 1;
    if (charIndex > currentText.length) {
      typingForward = false;
      setTimeout(updateTyping, 1200);
      return;
    }
  } else {
    charIndex -= 1;
    if (charIndex < 0) {
      typingForward = true;
      typingIndex = (typingIndex + 1) % typingPhrases.length;
      setTimeout(updateTyping, 350);
      return;
    }
  }

  typingText.textContent = currentText.slice(0, charIndex);
  setTimeout(updateTyping, typingForward ? 100 : 50);
}

function bukaModal(key, title) {
  const imageUrl = certImages[key] || certImages.web;
  modalTitle.textContent = title;
  modalImg.src = imageUrl;
  modalImg.alt = title;
  modal.classList.add('active');
}

function tutupModal() {
  modal.classList.remove('active');
}

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    tutupModal();
  }
});

navToggle.addEventListener('click', () => {
  navigation.classList.toggle('open');
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
});

function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach((element) => {
    const top = element.getBoundingClientRect().top;
    const offset = window.innerHeight * 0.85;
    if (top < offset) {
      element.classList.add('visible');
    }
  });
}

function updateScrollProgress() {
  const progress = document.getElementById('scrollProgress');
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = `${percent}%`;
}

function updateBackToTop() {
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 500) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
}

function updateHeroParallax() {
  const heroCover = document.querySelector('.hero-cover');
  if (!heroCover) return;
  const offset = window.scrollY * 0.04;
  heroCover.style.transform = `translateY(${offset}px)`;
}

let dinoScore = 0;
let dinoGameActive = false;
let dinoJumping = false;
let dinoInterval = null;
let dinoScoreInterval = null;

function updateDinoScore() {
  const scoreEl = document.getElementById('dinoScore');
  if (scoreEl) scoreEl.textContent = `Skor: ${dinoScore}`;
}

function resetDinoGame() {
  const dino = document.getElementById('dino');
  const obstacle = document.getElementById('obstacle');
  const message = document.getElementById('gameMessage');
  dinoScore = 0;
  dinoGameActive = false;
  dinoJumping = false;
  updateDinoScore();
  if (dino) dino.classList.remove('jump');
  if (obstacle) obstacle.classList.remove('obstacle--active');
  if (message) message.textContent = 'Klik atau tekan spasi untuk memulai.';
  if (dinoInterval) {
    clearInterval(dinoInterval);
    dinoInterval = null;
  }
  if (dinoScoreInterval) {
    clearInterval(dinoScoreInterval);
    dinoScoreInterval = null;
  }
}

function endDinoGame() {
  const obstacle = document.getElementById('obstacle');
  const message = document.getElementById('gameMessage');
  dinoGameActive = false;
  if (obstacle) obstacle.classList.remove('obstacle--active');
  if (message) message.textContent = `Game over! Skor kamu ${dinoScore}. Tekan mulai lagi.`;
  if (dinoInterval) {
    clearInterval(dinoInterval);
    dinoInterval = null;
  }
  if (dinoScoreInterval) {
    clearInterval(dinoScoreInterval);
    dinoScoreInterval = null;
  }
}

function checkDinoCollision() {
  const dino = document.getElementById('dino');
  const obstacle = document.getElementById('obstacle');
  if (!dino || !obstacle) return;
  const dinoRect = dino.getBoundingClientRect();
  const obstacleRect = obstacle.getBoundingClientRect();
  if (
    dinoRect.right > obstacleRect.left + 4 &&
    dinoRect.left < obstacleRect.right - 4 &&
    dinoRect.bottom > obstacleRect.top + 8
  ) {
    endDinoGame();
  }
}

function jumpDino() {
  const dino = document.getElementById('dino');
  if (!dino || !dinoGameActive || dinoJumping) return;
  dinoJumping = true;
  dino.classList.add('jump');
  setTimeout(() => {
    dino.classList.remove('jump');
    dinoJumping = false;
  }, 520);
}

function startDinoGame() {
  const message = document.getElementById('gameMessage');
  if (dinoGameActive) return;
  const obstacle = document.getElementById('obstacle');
  dinoScore = 0;
  dinoGameActive = true;
  updateDinoScore();
  if (message) message.textContent = 'Lompat sekarang! Hindari rintangan.';
  if (obstacle) obstacle.classList.add('obstacle--active');
  if (dinoScoreInterval) clearInterval(dinoScoreInterval);
  dinoScoreInterval = setInterval(() => {
    dinoScore += 1;
    updateDinoScore();
  }, 220);
  if (dinoInterval) clearInterval(dinoInterval);
  dinoInterval = setInterval(checkDinoCollision, 50);
}

function attachDinoListeners() {
  const startBtn = document.getElementById('dinoStartBtn');
  const jumpBtn = document.getElementById('dinoJumpBtn');
  const gameArea = document.getElementById('gameArea');

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (dinoGameActive) {
        resetDinoGame();
        startDinoGame();
      } else {
        startDinoGame();
      }
    });
  }

  if (jumpBtn) {
    jumpBtn.addEventListener('click', () => {
      if (!dinoGameActive) {
        startDinoGame();
      }
      jumpDino();
    });
  }

  if (gameArea) {
    gameArea.addEventListener('click', () => {
      if (!dinoGameActive) {
        startDinoGame();
      }
      jumpDino();
    });
  }

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' || event.code === 'ArrowUp') {
      event.preventDefault();
      if (!dinoGameActive) {
        startDinoGame();
      }
      jumpDino();
    }
  });
}

async function fetchGitHubProjects(username) {
  const projectList = document.getElementById('projectList');
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
    if (!response.ok) {
      throw new Error('GitHub API tidak dapat diakses');
    }
    const repos = await response.json();
    const webRepos = repos.filter((repo) => repo.language && ['JavaScript', 'TypeScript', 'HTML', 'CSS'].includes(repo.language));
    renderGitHubProjects(webRepos.length ? webRepos : repos.slice(0, 6));
  } catch (error) {
    if (projectList) {
      projectList.innerHTML = '<div class="project-card reveal delay-1"><div class="project-card__body"><h3>Gagal memuat repositori</h3><p>Periksa koneksi atau nama pengguna GitHub di script.</p></div></div>';
    }
    console.error(error);
  }
}

function renderGitHubProjects(repos) {
  const projectList = document.getElementById('projectList');
  if (!projectList) return;
  if (!repos || repos.length === 0) {
    projectList.innerHTML = '<div class="project-card reveal delay-1"><div class="project-card__body"><h3>Tidak ada repositori</h3><p>Belum ada repositori yang tersedia untuk pengguna ini.</p></div></div>';
    return;
  }

  projectList.innerHTML = '';
  repos.forEach((repo, index) => {
    const card = document.createElement('article');
    card.className = `project-card reveal delay-${Math.min(index + 1, 3)}`;
    card.innerHTML = `
      <div class="project-card__thumb"></div>
      <div class="project-card__body">
        <h3>${repo.name}</h3>
        <p>${repo.description ? repo.description : 'Repositori tanpa deskripsi singkat.'}</p>
        <div class="project-tags">
          <span>${repo.language ? repo.language : 'Web'}</span>
          <span>★ ${repo.stargazers_count}</span>
          <span>${repo.forks_count} forks</span>
        </div>
        <a class="btn btn-secondary" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">Lihat di GitHub</a>
      </div>
    `;
    projectList.appendChild(card);
  });
}

function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const message = document.getElementById('contactMessage').value.trim();
  if (!name || !email || !message) {
    alert('Silakan isi semua kolom sebelum mengirim pesan.');
    return;
  }
  alert(`Terima kasih, ${name}! Pesan Anda telah dikirim.`);
  event.target.reset();
}

window.addEventListener('scroll', () => {
  revealOnScroll();
  updateScrollProgress();
  updateBackToTop();
  updateHeroParallax();
});

window.addEventListener('load', () => {
  revealOnScroll();
  updateTyping();
  updateScrollProgress();
  updateBackToTop();
  updateHeroParallax();
  fetchGitHubProjects(githubUsername);

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', handleContactSubmit);
  }

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const certButtons = document.querySelectorAll('[data-cert-key]');
  certButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.getAttribute('data-cert-key');
      const title = button.getAttribute('data-cert-title');
      bukaModal(key, title);
    });
  });

  const closeBtn = document.querySelector('.close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', tutupModal);
  }

  attachDinoListeners();
});
