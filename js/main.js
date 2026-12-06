const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');

function updateThemeLabel() {
  const isDark = root.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-label', isDark ? 'Passer en mode clair' : 'Passer en mode sombre');
}

themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;

  try {
    localStorage.setItem('theme', next);
  } catch (error) {}

  updateThemeLabel();
});

updateThemeLabel();

const photo = document.querySelector('.about__photo img');

if (photo) {
  const removePhoto = () => photo.remove();

  if (photo.complete && photo.naturalWidth === 0) {
    removePhoto();
  } else {
    photo.addEventListener('error', removePhoto);
  }
}

document.querySelector('.footer__year').textContent = new Date().getFullYear();
