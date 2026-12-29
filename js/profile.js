(() => {
  const mast = document.querySelector('.mast');
  const menu = mast.querySelector('.menu');
  const nav = document.querySelector('#nav');
  function setOpen(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  mast.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', e => { if (!mast.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      menu.focus();
    }
  });
  mast.classList.add('ready');
  function revealEngineering() {
    if (['#digitalization', '#automation', '#solutions-delivery'].includes(location.hash)) {
      const section = document.getElementById('solutions-delivery');
      if (section) section.open = true;
    }
  }
  window.addEventListener('hashchange', revealEngineering);
  revealEngineering();

  const dialog = document.querySelector('dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  let active, opener, marker;
  function show(link) {
    const panel = document.getElementById(link.hash.slice(1));
    if (!panel || dialog.open) return;
    opener = link;
    active = panel;
    marker = document.createComment('QR');
    panel.replaceWith(marker);
    dialog.append(panel);
    dialog.setAttribute('aria-label', panel.getAttribute('aria-label'));
    panel.querySelector('img').loading = 'eager';
    dialog.showModal();
    panel.querySelector('.close').focus();
  }
  document.querySelectorAll('[data-qr]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(link);
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('.close')) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    marker.replaceWith(active);
    opener.focus();
  });
  function checkHash() {
    const target = [...document.querySelectorAll('[data-qr]')].find(a => a.hash === location.hash);
    if (target && !dialog.open) {
      history.replaceState(null, '', '#' + target.id);
      show(target);
    }
  }
  window.addEventListener('hashchange', checkHash);
  checkHash();
})();
