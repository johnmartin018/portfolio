    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    if (localStorage.theme === 'dark') {
      html.classList.add('dark');
      themeIcon.className = 'fa-solid fa-sun text-neutral-300';
    }

    themeToggle.addEventListener('click', () => {
      html.classList.toggle('dark');
      const isDark = html.classList.contains('dark');
      localStorage.theme = isDark ? 'dark' : 'light';
      themeIcon.className = isDark ? 'fa-solid fa-sun text-neutral-300' : 'fa-solid fa-moon text-neutral-700';
    });

    window.addEventListener('scroll', () => {
      const show = window.scrollY > 350;
      scrollTopBtn.classList.toggle('opacity-0', !show);
      scrollTopBtn.classList.toggle('pointer-events-none', !show);
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });