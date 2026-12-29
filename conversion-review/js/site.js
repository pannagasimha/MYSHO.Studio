(() => {
  const media = window.MYSHO_MEDIA;
  const gallery = document.querySelector('#projects');
  const dialog = document.querySelector('.film-dialog');
  const player = dialog.querySelector('video');
  const title = dialog.querySelector('h2');
  const status = dialog.querySelector('.player-error');
  const close = dialog.querySelector('.player-close');
  let opener;

  function openFilm(film, trigger) {
    if (!film || !film.video) return;
    if (!dialog.showModal) {
      location.href = film.video;
      return;
    }
    opener = trigger;
    title.textContent = film.title;
    status.hidden = true;
    player.poster = film.poster;
    player.src = film.video;
    dialog.showModal();
    document.documentElement.classList.add('screening-open');
    player.play().catch(() => { /* native controls remain available */ });
  }

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const frame = dialog.getBoundingClientRect();
    if (event.clientX < frame.left || event.clientX > frame.right ||
        event.clientY < frame.top || event.clientY > frame.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('screening-open');
    player.pause();
    player.removeAttribute('src');
    player.load();
    opener?.focus({ preventScroll: true });
  });
  player.addEventListener('error', () => {
    if (!dialog.open) return;
    status.replaceChildren(document.createTextNode('Playback failed. '));
    const link = document.createElement('a'); link.href = player.currentSrc || player.src;
    link.textContent = 'Open video directly'; link.target = '_blank'; link.rel = 'noopener noreferrer'; status.append(link);
    if (title.textContent === media.screening.reel.title) { const external = document.createElement('a'); external.href = 'https://f.io/RMgElgsp'; external.textContent = 'Watch on Frame.io'; external.target = '_blank'; external.rel = 'noopener noreferrer'; status.append(document.createTextNode(' · '), external); }
    status.hidden = false;
  });

  document.querySelectorAll('[data-film]').forEach(button => {
    button.addEventListener('click', event => { const film = media.screening[button.dataset.film]; if (!film?.video) return; event.preventDefault(); openFilm(film, button); });
  });

  media.projects.forEach(project => {
    const card = document.createElement('article');
    const title = document.createElement('h3');
    const type = document.createElement('p');
    const description = document.createElement('p');
    const action = document.createElement(project.video ? 'button' : 'a');
    const caption = document.createElement('div');
    title.textContent = project.title;
    type.className = 'project-label';
    type.textContent = project.type;
    description.textContent = project.description;
    caption.className = 'project-caption';

    if (project.video) {
      const poster = new Image();
      poster.src = project.poster;
      poster.alt = '';
      poster.loading = 'lazy';
      poster.decoding = 'async';
      poster.width = 1120;
      poster.height = 630;
      action.className = 'film-cover';
      action.type = 'button';
      action.setAttribute('aria-label', 'Watch ' + project.title);
      const play = document.createElement('span');
      play.className = 'film-play';
      play.textContent = 'Watch film ▶';
      play.setAttribute('aria-hidden', 'true');
      action.append(poster, play);
      action.addEventListener('click', () => openFilm(project, action));
      card.append(action);
    } else {
      action.className = 'project-outlink';
      action.href = project.href;
      action.textContent = 'Watch on YouTube ↗';
    }

    caption.append(type, title, description);
    if (project.title === 'How to Fix PRIME') { const credit = document.createElement('details'); credit.className = 'project-credit'; const summary = document.createElement('summary'); summary.textContent = 'Project credits'; const note = document.createElement('small'); note.textContent = 'Independent editorial project; not commissioned by or affiliated with PRIME.'; credit.append(summary, note); caption.append(credit); }
    if (!project.video) caption.append(action);
    card.append(caption);
    gallery.append(card);
  });

  document.addEventListener('play', event => {
    if (!(event.target instanceof HTMLVideoElement)) return;
    document.querySelectorAll('video').forEach(video => {
      if (video !== event.target) video.pause();
    });
  }, true);

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-frame');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2 });
    document.querySelectorAll('#projects article, .ls-wordmark').forEach(element => observer.observe(element));
  }
})();
