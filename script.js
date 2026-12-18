const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

function labelTheme() {
  themeToggle.setAttribute('aria-checked', root.classList.contains('dark'));
}

themeToggle.addEventListener('click', () => {
  const isDark = root.classList.toggle('dark');
  try { localStorage.theme = isDark ? 'dark' : 'light'; } catch (e) {}
  labelTheme();
});
labelTheme();

// Project previews: show the project image; play on hover or focus, return to the image on leave
const canHover = matchMedia('(hover: hover)').matches;

document.querySelectorAll('.screen').forEach(screen => {
  const video = screen.querySelector('video');
  const play = () => { screen.classList.add('playing'); video.play().catch(() => {}); };
  const stop = () => { screen.classList.remove('playing'); video.pause(); video.currentTime = 0; };

  screen.addEventListener('mouseenter', play);
  screen.addEventListener('mouseleave', stop);
  screen.addEventListener('focus', play);
  screen.addEventListener('blur', stop);

  // Touch screens have no hover: tap to play or stop
  if (!canHover) {
    screen.addEventListener('click', () => (video.paused ? play() : stop()));
  }
});

// Show only the first two projects until "See More" is clicked
const seeMoreBtn = document.getElementById('see-more-btn');
const extraProjects = Array.from(document.querySelectorAll('.project')).slice(2);

if (extraProjects.length) {
  extraProjects.forEach(project => { project.hidden = true; });
  seeMoreBtn.hidden = false;

  seeMoreBtn.addEventListener('click', () => {
    extraProjects.forEach(project => { project.hidden = false; });
    seeMoreBtn.remove();
  });
}