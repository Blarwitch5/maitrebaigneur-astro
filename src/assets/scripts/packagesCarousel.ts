/**
 * Pagination des grilles tarifaires qui défilent horizontalement sur mobile.
 * Chaque point est un bouton qui amène la carte correspondante ; l'actif porte aria-current.
 */
function setupPackagesCarousels() {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((track) => {
    if (track.dataset.ready) return;
    track.dataset.ready = 'true';

    const cards = [...track.querySelectorAll<HTMLElement>(':scope > .package')];
    if (cards.length < 2) return;

    const dots = document.createElement('div');
    dots.className = 'packages__dots';
    dots.setAttribute('role', 'group');
    dots.setAttribute('aria-label', 'Choisir une carte');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dotEls = cards.map((card, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'packages__dot';
      const title = card.querySelector('.package__title')?.textContent?.trim();
      dot.setAttribute(
        'aria-label',
        `Carte ${index + 1} sur ${cards.length}${title ? ` : ${title}` : ''}`
      );
      dot.addEventListener('click', () => {
        // Défilement limité au carrousel (scrollIntoView ferait aussi bouger la page) ;
        // la carte se cale sur la marge du texte (scroll-padding).
        const offset =
          card.getBoundingClientRect().left -
          track.getBoundingClientRect().left -
          parseFloat(getComputedStyle(track).scrollPaddingLeft || '0');
        track.scrollTo({
          left: track.scrollLeft + offset,
          behavior: reduceMotion.matches ? 'auto' : 'smooth',
        });
      });
      dots.appendChild(dot);
      return dot;
    });
    track.after(dots);

    const setActive = (activeIndex: number) =>
      dotEls.forEach((dot, index) => {
        const isActive = index === activeIndex;
        dot.classList.toggle('is-active', isActive);
        if (isActive) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    setActive(0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(cards.indexOf(entry.target as HTMLElement));
        });
      },
      { root: track, threshold: 0.6 }
    );
    cards.forEach((card) => observer.observe(card));
  });
}

setupPackagesCarousels();
document.addEventListener('astro:after-swap', setupPackagesCarousels);
