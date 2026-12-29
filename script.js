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
  const draw = () => {
    const w = svg.clientWidth, h = svg.clientHeight;
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let glow = '', lines = '', lights = '';
    for (let i = 0; i < 33; i++) {
      const end = h * (1 + 2 * (i % 3)) / 6 + (Math.floor(i / 3) - 5) * h * .011;
      const y = [0, 1, 2, 3].map(() => h * (.08 + rnd() * .84));
      const at = (x, v) => `${Math.round(x * w)} ${Math.round(v)}`;
      const d = `d="M${at(0, y[0])}C${at(.1, y[1])} ${at(.14, y[2])} ${at(.25, y[3])}S${at(.38, y[1])} ${at(.5, (y[2] + end) / 2)}S${at(.66, end)} ${at(.8, end)}L${at(1, end)}"`;
      if (i % 3 === 0 || i < 12) glow += `<path ${d} stroke-width="12" opacity=".09"/>`;
      lines += `<path class="line" pathLength="1" ${d} stroke-width="${(1 + rnd() * 1.6).toFixed(1)}" opacity="${(.45 + rnd() * .55).toFixed(2)}"/>`;
      if (i % 4 === 1) lights += `<path class="light" pathLength="1" ${d} style="animation-delay:-${(i * .37).toFixed(1)}s"/>`;
    }
    svg.innerHTML = `<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" x2="${w}"><stop stop-color="#2f6bff"/><stop offset=".45" stop-color="#22c8ff"/><stop offset=".8" stop-color="#3dff9e"/></linearGradient></defs><g stroke="url(#g)">${glow}${lines}</g>${lights}`;
  };
  let drawn = 0;
  new ResizeObserver(() => { if (svg.clientWidth !== drawn) { drawn = svg.clientWidth; draw(); } }).observe(svg);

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
