(() => {
  const header = document.querySelector('.header');
  const backTop = document.querySelector('.back-top');
  const menuButton = document.querySelector('.menu-mobile');
  const navbar = document.querySelector('.navbar');
  const faqButtons = document.querySelectorAll('.faq-question');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateScrollState = () => {
    header?.classList.toggle('active', window.scrollY > 20);
    backTop?.classList.toggle('show', window.scrollY > 500);
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  menuButton?.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    menuButton.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    document.body.classList.toggle('menu-open', isOpen);
  });

  navbar?.addEventListener('click', ({ target }) => {
    if (target.closest('a') && navbar.classList.contains('open')) menuButton?.click();
  });

  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const answer = document.getElementById(button.getAttribute('aria-controls'));
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      faqButtons.forEach((otherButton) => {
        const otherAnswer = document.getElementById(otherButton.getAttribute('aria-controls'));
        otherButton.setAttribute('aria-expanded', 'false');
        if (otherAnswer) otherAnswer.hidden = true;
      });
      button.setAttribute('aria-expanded', String(!isOpen));
      if (answer) answer.hidden = isOpen;
    });
  });

  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
  document.querySelector('[data-current-year]').textContent = new Date().getFullYear();
})();
