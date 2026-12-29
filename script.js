{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Mobile menu
  const menu = $('#menu'), nav = $('#nav');
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Highlight the section being read
  const links = $$('#nav a');
  const spy = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting)
      links.forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }, { rootMargin: '-35% 0px -60% 0px' });
  $$('main > section[id]').forEach(s => spy.observe(s));

  // Tabs: each [role=tab] shows the panel named in its aria-controls
  for (const list of $$('[role=tablist]')) {
    const tabs = $$('[role=tab]', list);
    const pick = (tab, focus) => {
      for (const t of tabs) {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      }
      if (focus) tab.focus();
    };
    list.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) pick(t); });
    list.addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement), n = tabs.length;
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      pick(tabs[(to + n) % n], true);
    });
    pick(tabs[0]);
  }

  // A link straight to a case study opens its full write-up
  const openCase = () => {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el && el.classList.contains('case')) $('details', el).open = true;
  };
  addEventListener('hashchange', openCase);
  openCase();

  // Hero drawing: tangled needs on the left, three clear outcomes on the right
  const svg = $('#lines');
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let out = '<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" x2="1000"><stop stop-color="#58a6ff"/><stop offset=".55" stop-color="#3fd6b8"/><stop offset="1" stop-color="#4dff9a"/></linearGradient></defs>';
  for (let i = 0; i < 21; i++) {
    const end = [100, 300, 500][i % 3] + (Math.floor(i / 3) - 3) * 7;
    const y = [0, 1, 2, 3].map(() => 150 + rnd() * 300);
    out += `<path pathLength="1" stroke="url(#g)" opacity="${(.45 + rnd() * .55).toFixed(2)}" d="M0 ${y[0] | 0}C90 ${y[1] | 0} 130 ${y[2] | 0} 230 ${y[3] | 0}S360 ${y[1] | 0} 470 ${(y[2] + end) / 2 | 0}S640 ${end} 760 ${end}L1000 ${end}"/>`;
  }
  svg.innerHTML = out;

  // Contact form: opens a ready-written email. To receive messages directly, see README.
  const form = $('#form'), status = $('#status'), address = $('#address').textContent.trim();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `Portfolio enquiry from ${d.get('name')}`;
    const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
    location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Your email app should now be open with this message, ready to send. If it isn't, write to ${address}.`;
  });
  $('#copy').addEventListener('click', async e => {
    try { await navigator.clipboard.writeText(address); e.target.textContent = 'Email address copied'; }
    catch { e.target.textContent = 'Select the address above to copy it'; }
  });
}
