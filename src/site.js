{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* old single page links such as /#accreditations go to the new address */
const OLD = __OLD__, goOld = () => { const t = OLD[location.hash.slice(1)]; if (t && location.pathname == '/') location.replace(t); };
goOld(); addEventListener('hashchange', goOld);

/* photos that finished before this script ran */
document.querySelectorAll('.pic img,.bg img').forEach(i => { if (i.complete && i.naturalWidth) i.classList.add('ok'); });

/* menus */
const nav = $('nav'), menu = $('menu'), dds = [...nav.querySelectorAll('.dd')], wide = matchMedia('(min-width:1081px)');
const drop = (d, o) => dds.forEach(x => { const y = x == d && o; x.classList.toggle('open', y); x.firstElementChild.setAttribute('aria-expanded', y); });
const close = () => { drop(); nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
dds.forEach(d => { let t = 0, out; const b = d.firstElementChild;
  d.onpointerenter = e => { clearTimeout(out); if (e.pointerType == 'mouse' && wide.matches && !d.classList.contains('open')) { drop(d, true); t = Date.now(); } };
  d.onpointerleave = e => { if (e.pointerType == 'mouse' && wide.matches) out = setTimeout(() => d.classList.contains('open') && drop(), 180); };
  b.onclick = e => { if (!e.detail || Date.now() - t > 400) drop(d, !d.classList.contains('open')); };
  d.onkeydown = e => { if (e.key == 'Escape' && d.classList.contains('open')) { e.stopPropagation(); drop(); b.focus(); } };
  d.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !d.contains(e.relatedTarget)) drop(); }); });
document.addEventListener('pointerdown', e => { if (wide.matches && !nav.contains(e.target)) drop(); });
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
addEventListener('keydown', e => { if (e.key == 'Escape') close(); });
addEventListener('load', () => nav.querySelectorAll('img').forEach(i => i.loading = 'eager'));

/* moving photo heroes */
if ($('vh')) $('vh').onclick = e => { const b = e.currentTarget, s = b.closest('.hero').classList.toggle('still'); b.classList.toggle('off', s); b.setAttribute('aria-label', s ? 'Play moving photos' : 'Pause moving photos'); };

/* the large photo follows the row you point at or tab to */
document.querySelectorAll('.sg').forEach(g => g.querySelectorAll('.hp1').forEach(l => { const on = () => { g.querySelector('.on')?.classList.remove('on'); l.classList.add('on'); }; l.onpointerenter = on; l.addEventListener('focusin', on); }));

/* what do you need to protect? */
const FT = [...document.querySelectorAll('.ft1 button')], FP = [...document.querySelectorAll('.fp')];
FT.forEach((b, i) => b.onclick = () => { FT.forEach((x, j) => x.setAttribute('aria-pressed', j == i)); FP.forEach((x, j) => x.classList.toggle('on', j == i)); });

/* homepage slideshow */
if ($('gs')) {
  const box = $('gs'), T = [...$('tabs').children], I = [...box.querySelectorAll('.sl')], hold = $('hold'); let now = 0;
  const load = i => { const m = I[i % T.length].querySelector('img'); if (m?.dataset.src) { m.loading = 'eager'; if (m.dataset.srcset) m.srcset = m.dataset.srcset; m.src = m.dataset.src; delete m.dataset.src; } return m; };
  const run = i => { now = i = (i + T.length) % T.length;
    T.forEach((b, j) => { b.classList.remove('run'); b.setAttribute('aria-pressed', j == i); });
    I.forEach((m, j) => { m.classList.toggle('show', j == i); m.inert = j != i; });
    const m = load(i), go = () => { load(i + 1); if (now == i) { void T[i].offsetWidth; T[i].classList.add('run'); } };
    if (!m || m.complete) go(); else { m.addEventListener('load', go, {once: true}); m.addEventListener('error', go, {once: true}); } };
  T.forEach((b, i) => { b.onclick = () => run(i); b.querySelector('i').onanimationend = () => run(now + 1); });
  hold.onclick = () => hold.setAttribute('aria-label', box.classList.toggle('hold') ? 'Play slideshow' : 'Pause slideshow');
  if (calm) hold.hidden = true;
  run(0);
}

/* enquiry form: sends through /api/enquiry, or falls back to a ready made email */
if ($('enq')) {
  const f = $('enq'), o = $('out'), t = $('txt'), c = $('copy'), b = $('send'), pick = new URLSearchParams(location.search).get('service');
  if (pick && [...$('f-service').options].some(x => x.value == pick)) $('f-service').value = pick;
  f.onsubmit = async e => { e.preventDefault();
    const d = Object.fromEntries(new FormData(f)); b.disabled = true; b.textContent = 'Sending…'; let ok = false;
    try { ok = (await fetch('/api/enquiry', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(d), signal: AbortSignal.timeout(12000)})).ok; } catch {}
    b.disabled = false; b.textContent = 'Send enquiry';
    if (ok) { f.reset(); f.hidden = true; o.hidden = true; $('sent').hidden = false; $('sent').focus(); return; }
    const text = Object.entries(d).filter(x => x[0] != 'Website' && x[1].trim()).map(x => x[0] + ': ' + x[1]).join('\n'); t.textContent = text;
    $('mail').href = 'mailto:info@mantraoperations.com?subject=' + encodeURIComponent('Security enquiry: ' + d.Service) + '&body=' + encodeURIComponent(text);
    o.hidden = false; o.scrollIntoView({block: 'nearest'}); };
  f.oninput = () => o.hidden = true;
  c.onclick = () => navigator.clipboard.writeText(t.textContent).then(() => { c.textContent = 'Copied'; setTimeout(() => c.textContent = 'Copy text', 2000); }).catch(() => getSelection().selectAllChildren(t));
}
}
/* WhatsApp chat: writes a message here, then opens WhatsApp with it */
{
  const b = document.getElementById('wbtn'), p = document.getElementById('wap'), t = document.getElementById('wat');
  if (b) {
    const open = o => { p.hidden = !o; b.setAttribute('aria-expanded', o); if (o) t.focus(); else b.focus(); };
    b.onclick = () => open(p.hidden);
    document.getElementById('wax').onclick = () => open(false);
    p.addEventListener('keydown', e => { if (e.key == 'Escape') { e.stopPropagation(); open(false); } });
    p.querySelectorAll('.waq button').forEach(q => q.onclick = () => { t.value = q.textContent + '. '; t.focus(); });
    document.getElementById('wag').onclick = () => { const m = t.value.trim() || 'Hello Mantra, I would like some help with security.'; window.open('https://wa.me/2349024444550?text=' + encodeURIComponent(m), '_blank', 'noopener'); };
  }
}
