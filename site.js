(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const m = $('.menu'), nav = $('#menu'), zetMenu = o => { nav.classList.toggle('open', o); m.setAttribute('aria-expanded', o); m.textContent = o ? 'Dicht' : 'Menu'; };
m.onclick = () => zetMenu(!nav.classList.contains('open')); document.addEventListener('click', e => { if (nav.classList.contains('open') && e.target !== m) zetMenu(false); }); addEventListener('keydown', e => { if (e.key === 'Escape') zetMenu(false); });
if ($('#t')) $('#t').value = new URLSearchParams(location.search).get('t') || ''; // de app gaat na het betalen vanzelf open
let geluid = null; const zeg = f => { if (geluid) geluid.pause(); geluid = new Audio('stem/' + f + '.mp3'); geluid.play().catch(() => {}); };

// het speelbare huis
if ($('#spel')) {
  const R = { koelkast: ['Mijn licht gaat aan als jij me opendoet.', 'Ik houd de melk koud en de yoghurt goed.'], kapstok: ['Ik heb haken, maar vissen doe ik niet.', 'Ik draag alle jassen die je hier ziet.'], bed: ['Overdag lig ik stil te wachten.', 'Ik draag jou door alle nachten.'] };
  const DIT = { bed: 'het bed', douche: 'de douche', speelgoedkist: 'de speelgoedkist', koelkast: 'de koelkast', kapstok: 'de kapstok', bank: 'de bank' };
  const rij = Object.keys(R), kind = $('#kind'), kist = $('#kist'), tip = $('#tip'), lees = $('#lees'), ster = $$('#sterren svg'); let i = 0, bezig = false, klaar = false;
  const SPREEK = lees.innerHTML, OPNIEUW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12A7 7 0 1 0 8 6.300M8 2V7H13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const raadsel = () => { $('#raadsel').innerHTML = R[rij[i]].join('<br>'); };
  const plaats = $$('.kamer').map(k => k.dataset.k), gluur = (id, aan) => { const g = $(`.huis .gluur[data-k="${plaats.indexOf(id)}"]`); if (g) g.classList.toggle('gezien', !!aan); };
  const naar = (k, dx = 0) => { kind.style.left = parseFloat(k.style.left) + parseFloat(k.style.width) * (.5 + dx) + '%'; kind.style.top = parseFloat(k.style.top) + parseFloat(k.style.height) * .97 + '%'; };
  $$('.kamer').forEach(k => k.onclick = () => {
    if (bezig || klaar) return; const id = k.dataset.k;
    if (id !== rij[i]) { k.classList.remove('fout'); void k.offsetWidth; k.classList.add('fout'); tip.textContent = `Nee, dat is ${DIT[id]}. Kijk nog eens rond.`; return; }
    bezig = true; kind.classList.add('loopt'); naar(k, i === 2 ? -.3 : 0); tip.textContent = `Ja! Het was ${DIT[id]}.`;
    setTimeout(() => {
      kind.classList.remove('loopt'); k.classList.add('goed'); gluur(id, 1); ster[i].classList.add('aan'); i++;
      if (i < rij.length) setTimeout(() => { k.classList.remove('goed'); raadsel(); tip.textContent = i === 1 ? 'Nog twee plekken.' : 'Nog één plek, daar ligt de schat.'; bezig = false; }, 1100);
      else { klaar = true; bezig = false; kist.hidden = false; kist.style.left = parseFloat(k.style.left) + parseFloat(k.style.width) * .68 + '%'; kist.style.top = parseFloat(k.style.top) + parseFloat(k.style.height) * .99 + '%'; $('#raadsel').innerHTML = 'De schat is gevonden!<br>Nu in jullie eigen huis?'; tip.innerHTML = '<a href="' + $('.speel').href + '">Speel het voorbeeld in de app</a>'; lees.innerHTML = OPNIEUW; lees.setAttribute('aria-label', 'Nog een keer spelen'); }
    }, 800);
  });
  lees.onclick = () => {
    if (!klaar) return zeg('r-' + rij[i]);
    klaar = false; i = 0; kist.hidden = true; ster.forEach(s => s.classList.remove('aan')); $$('.kamer').forEach(k => { k.classList.remove('goed'); gluur(k.dataset.k, 0); }); kind.style.left = kind.style.top = ''; lees.innerHTML = SPREEK; lees.setAttribute('aria-label', 'Lees voor'); raadsel(); tip.textContent = 'Tik op de goede plek in het huis.';
  };
}

// de vriendjes
$$('.rijtje button').forEach(b => b.onclick = () => {
  const t = $(`template[data-t="${b.dataset.t}"]`), [w, f] = t.innerHTML.split('<hr>'), g = $('#grootfig');
  $$('.rijtje button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#wereld').innerHTML = w; g.innerHTML = f; g.classList.remove('hallo'); void g.offsetWidth; g.classList.add('hallo');
  const z = $('#zegt'); z.innerHTML = '<b></b><span></span>'; z.firstChild.textContent = t.dataset.n; z.lastChild.textContent = t.dataset.z; zeg(b.dataset.t + '-hoi');
  const r = $('.toneel').getBoundingClientRect(); if (innerWidth > 900 && (r.top < 70 || r.bottom > innerHeight)) $('.toneel').scrollIntoView({ block: 'center' });
});

// draaiboek voor het feestje
const plan = $('#plan');
if (plan) {
  const S = { 4: [[4, 5, 6], [15, 20]], 6: [[6, 6, 7], [20, 30]], 8: [[8, 8, 8], [30, 45]] };
  const reken = () => {
    const n = +$('#hoeveel').value, oud = plan.querySelector('[name=oud]:checked').value, [pl, du] = S[oud], twee = n > 8, groep = twee ? Math.ceil(n / 2) : n;
    const plek = pl[groep < 5 ? 0 : groep < 8 ? 1 : 2], b0 = Math.floor(plek * 3 / groep), b1 = Math.ceil(plek * 3 / groep); // drie taken per plek: oplossen, foto maken en voordoen
    $('#hoeveelt').textContent = n; const [u, mi] = ($('#tijd').value || '14:00').split(':').map(Number); let t = u * 60 + mi;
    const kl = x => { x = (x + 1440) % 1440; return String(x / 60 | 0).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); };
    const dag = twee
      ? [[15, 'Binnenkomen en cadeautjes uitpakken'], [du[1], 'Groep 1 zoekt. Groep 2 eet taart en doet een spelletje.'], [du[1], 'Groep 2 zoekt. Groep 1 eet taart en doet een spelletje.'], [15, 'Samen de schat openmaken en verdelen'], [90 - 2 * du[1], 'Vrij spelen of dansen'], [0, 'Ouders halen de kinderen op']]
      : [[20, 'Binnenkomen en cadeautjes uitpakken'], [20, 'Taart en iets drinken'], [5, 'De schat verstoppen, terwijl de kinderen hun handen wassen'], [du[1], `Speurtocht langs ${plek} plekken`], [15, 'Schat openmaken en verdelen'], [60 - du[1], 'Vrij spelen of dansen'], [0, 'Ouders halen de kinderen op']];
    $('#cijfers').innerHTML = `<li><b>${plek}</b>plekken</li><li><b>${du[0]} tot ${du[1]}</b>minuten zoeken${twee ? ' per groep' : ''}</li><li><b>${b0 === b1 ? b0 : b0 + ' of ' + b1}×</b>aan de beurt per kind</li>`;
    $('#schema').innerHTML = dag.filter((d, i) => d[0] || i === dag.length - 1).map(d => { const r = `<li><time>${kl(t)}</time><span>${d[1]}</span></li>`; t += d[0]; return r; }).join('');
    const raad = $('#raad'); raad.hidden = !twee; raad.textContent = `Met ${n} kinderen wachten ze lang op hun beurt. Maak daarom twee groepen en voor elke groep een eigen speurtocht.`;
    $('#klaar').innerHTML = `<b>Leg klaar:</b> ${n} zakjes voor de schat, foto’s van ${plek} plekken${twee ? ' per groep' : ''} en een opgeladen telefoon.`;
  };
  plan.addEventListener('input', reken); reken();
}

// kopiëren
$$('[data-kopie]').forEach(b => { const oud = b.textContent; b.onclick = async () => { const p = $('#' + b.dataset.kopie); try { await navigator.clipboard.writeText(p.textContent); b.textContent = 'Gekopieerd'; } catch (e) { const r = document.createRange(); r.selectNodeContents(p); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Tekst is geselecteerd'; } setTimeout(() => b.textContent = oud, 2500); }; });
})();
