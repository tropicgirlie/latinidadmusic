const rhythms = {
  cumbia: {
    number: '01 / CARIBBEAN COAST', title: 'Cumbia',
    lede: 'A gathering rhythm, made for movement and constantly reimagined.',
    body: 'On Colombia’s Caribbean coast, cumbia lives among a rich exchange of dance, percussion and melody. It has traveled widely and keeps taking new forms while inviting people into the circle.',
    origin: 'Cumbia’s many forms grew from centuries of encounter among Indigenous, African and mixed communities on Colombia’s Caribbean coast. Gaita flutes, drums and dance carry different local histories within the wider sound.',
    tags: ['DRUMS', 'DANCE', 'CARIBBEAN'],
    source: 'https://avpreservation.si.edu/spotlight/mexican-america/mexican-america-glossary',
    artists: [
      {name:'Totó La Momposina', kind:'Traditional voice', track:'El Pescador', url:'https://www.youtube.com/watch?v=3wN5YcDTx0Y'},
      {name:'Lucho Bermúdez', kind:'Orchestral classic', track:'Colombia Tierra Querida', url:'https://www.youtube.com/watch?v=71mKm2ezSWQ'},
      {name:'Bomba Estéreo', kind:'Contemporary fusion', track:'Fuego', url:'https://www.youtube.com/watch?v=5iIwl4jqVOw'}
    ]
  },
  vallenato: {
    number: '02 / GREATER MAGDALENA', title: 'Vallenato',
    lede: 'A storyteller’s music carried by accordion, drum and memory.',
    body: 'Traditional vallenato grew from the cultural currents of northern Colombia. Its songs carry wit, longing and everyday stories, with accordion, caja and guacharaca at the center of the sound.',
    origin: 'In the Greater Magdalena region, songs of cowherders met African chants, Indigenous dance rhythms, Spanish verse and instruments of European origin. Traditional vallenato tells stories through four airs: paseo, son, merengue and puya.',
    tags: ['ACCORDION', 'STORIES', 'MAGDALENA'],
    source: 'https://ich.unesco.org/en/USL/traditional-vallenato-music-of-the-greater-magdalena-region-01095',
    artists: [
      {name:'Diomedes Díaz', kind:'Vallenato voice', track:'Bonita', url:'https://www.youtube.com/watch?v=JX0b0OwKGE0'},
      {name:'Carlos Vives', kind:'Contemporary interpretation', track:'La Gota Fría', url:'https://www.youtube.com/watch?v=Nmb80HXWsFQ'},
      {name:'Silvestre Dangond', kind:'Modern vallenato', track:'Las Locuras Mías', url:'https://www.youtube.com/watch?v=bi3-j4crPT4'}
    ]
  },
  marimba: {
    number: '03 / SOUTH PACIFIC', title: 'Marimba',
    lede: 'Wood, drums and voices in a tradition shared across the Pacific.',
    body: 'Marimba music and traditional chants are woven into community life in Colombia’s South Pacific and Ecuador’s Esmeraldas province. Palm-wood keys, drums and voices carry celebrations, ritual and collective memory.',
    origin: 'In Afro-descendant communities along the Pacific coast, palm-wood marimba, drums, maracas and singing accompany ritual, celebration and daily life. This tradition belongs to communities in both Colombia and Ecuador.',
    tags: ['MARIMBA', 'VOICE', 'COLOMBIA + ECUADOR'],
    source: 'https://ich.unesco.org/en/RL/marimba-music-traditional-chants-and-dances-from-the-colombia-south-pacific-region-and-esmeraldas-province-of-ecuador-01099',
    artists: [
      {name:'Canalón de Timbiquí', kind:'Pacific voices', track:'Tío Guachupecito', url:'https://www.youtube.com/watch?v=2e6YcuUAPR4'},
      {name:'Grupo Bahía', kind:'Pacific ensemble', track:'Te Vengo a Cantar', url:'https://www.youtube.com/watch?v=xq3M_h8LD_I'},
      {name:'Herencia de Timbiquí', kind:'Contemporary Pacific sound', track:'Amanece', url:'https://www.youtube.com/watch?v=BuBrF_npl_g'}
    ]
  },
  bullerengue: {
    number: '04 / CARIBBEAN COAST', title: 'Bullerengue',
    lede: 'Listen for the cantadora and the chorus that answers her.',
    body: 'As the dancers move, handclaps and the llamador hold the beat. The alegre drum plays around the sung phrases.',
    origin: 'Afro-Colombian communities along the Caribbean coast have passed this sung dance from one generation to the next. You can hear it in María La Baja, Puerto Escondido and Necoclí.',
    tags: ['VOICE', 'DRUMS', 'DANCE'],
    source: 'https://www.mincultura.gov.co/noticias/Paginas/colombia-reconoce-a-tres-territorios-que-mantienen-vivo-el-legado-del-bullerengue.aspx',
    artists: [
      {name:'Orito Cantora & Jenn del Tambó', kind:'Mapalé', track:'Soy guerrera, soy tamborera', url:'https://www.youtube.com/watch?v=Fiv4A0KpBOc'}
    ]
  }
};

const savedEntries = new Map(Object.entries(rhythms));
for (const article of document.querySelectorAll('.br-entry')) {
  savedEntries.set(article.id, {
    title: article.querySelector('h3').textContent,
    number: 'BRAZIL / VOL. 02',
    article
  });
}

const countryPicker = document.querySelector('.country-picker');
const featuredPanels = document.querySelectorAll('[data-feature]');

function featureCountry(country) {
  for (const panel of featuredPanels) {
    panel.hidden = panel.dataset.feature !== country;
  }
  for (const option of countryPicker.elements) {
    option.checked = option.value === country;
  }
}

const initialCountry = new URLSearchParams(location.search).get('country');
featureCountry(initialCountry === 'brazil' ? 'brazil' : 'colombia');
countryPicker.hidden = false;
countryPicker.addEventListener('change', event => {
  const country = event.target.value;
  featureCountry(country);
  const url = new URL(location.href);
  if (country === 'colombia') url.searchParams.delete('country');
  else url.searchParams.set('country', country);
  history.replaceState(history.state, '', url);
});

const storageKey = 'latinidad-saved-rhythms-v1';
let activeRhythm = 'cumbia';
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]').filter(key => savedEntries.has(key))); } catch (_) {}

const $ = selector => document.querySelector(selector);
const translate = source => window.LatinidadI18n.t(source);
const currentLanguage = () => window.LatinidadI18n.lang;
const artistList = $('#artist-list');
const drawer = $('#saved-drawer');
const backdrop = $('#drawer-backdrop');
let returnFocus = null;

function renderRhythm(key, scroll = false) {
  if (!rhythms[key]) return;
  activeRhythm = key;
  const rhythm = rhythms[key];
  $('#detail-number').textContent = translate(rhythm.number);
  $('#detail-title').innerHTML = `${rhythm.title}<span class="detail-asterisk" aria-hidden="true">✳</span>`;
  $('#detail-lede').textContent = translate(rhythm.lede);
  $('#detail-body').textContent = translate(rhythm.body);
  $('#detail-origin').textContent = translate(rhythm.origin);
  $('#detail-tags').replaceChildren(...rhythm.tags.map(tag => { const span = document.createElement('span'); span.textContent = translate(tag); return span; }));
  $('#featured-performance').hidden = key !== 'bullerengue';
  $('#detail-source').href = rhythm.source;
  artistList.replaceChildren(...rhythm.artists.map((artist, index) => {
    const link = document.createElement('a');
    link.className = 'artist-row'; link.href = artist.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', currentLanguage() === 'es' ? `Abrir ${artist.name} · ${artist.track} en YouTube` : currentLanguage() === 'pt-BR' ? `Abrir ${artist.name} · ${artist.track} no YouTube` : `Open ${artist.name} · ${artist.track} on YouTube`);
    const num = document.createElement('span'); num.className = 'artist-index'; num.textContent = `0${index + 1}`;
    const name = document.createElement('span'); name.className = 'artist-name'; name.textContent = artist.name;
    const kind = document.createElement('span'); kind.className = 'artist-kind'; kind.textContent = `${artist.track} · ${translate(artist.kind)}`; name.append(kind);
    const arrow = document.createElement('span'); arrow.className = 'artist-arrow'; arrow.setAttribute('aria-hidden','true'); arrow.textContent = '↗';
    link.append(num,name,arrow); return link;
  }));
  document.querySelectorAll('.rhythm-card').forEach(card => card.classList.toggle('active', card.dataset.rhythm === key));
  if (scroll) $('#listen').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}

function updateSaved() {
  $('#saved-count').textContent = saved.size;
  document.querySelectorAll('[data-save]').forEach(button => {
    const isSaved = saved.has(button.dataset.save);
    button.setAttribute('aria-pressed', String(isSaved));
    const title = savedEntries.get(button.dataset.save).title;
    button.setAttribute('aria-label', currentLanguage() === 'es' ? `${isSaved ? 'Quitar' : 'Guardar'} ${title}${isSaved ? ' de mis ritmos' : ''}` : currentLanguage() === 'pt-BR' ? `${isSaved ? 'Remover' : 'Salvar'} ${title}${isSaved ? ' dos meus ritmos' : ''}` : `${isSaved ? 'Remove' : 'Save'} ${title}${isSaved ? ' from saved rhythms' : ''}`);
    button.textContent = isSaved ? '♥' : '♡';
  });
  const content = $('#saved-content');
  content.replaceChildren();
  if (!saved.size) {
    const empty = document.createElement('p'); empty.className = 'empty-saved'; empty.textContent = translate('Your trail starts with one sound.');
    const hint = document.createElement('small'); hint.textContent = translate('Tap a heart on any rhythm card to keep it close.'); empty.append(hint); content.append(empty);
  } else {
    [...saved].forEach(key => {
      const entry = savedEntries.get(key);
      const item = document.createElement('div'); item.className = 'saved-item';
      const go = document.createElement('button'); go.type='button';
      const name = document.createElement('strong'); name.textContent = entry.title;
      const region = document.createElement('span'); region.textContent = translate(entry.number);
      go.append(name, region);
      go.addEventListener('click', () => {
        closeDrawer();
        if (entry.article) {
          entry.article.focus({preventScroll: true});
          entry.article.scrollIntoView({block: 'start'});
        } else {
          renderRhythm(key, true);
        }
      });
      const remove = document.createElement('button'); remove.type='button'; remove.className='remove'; remove.textContent='×'; remove.setAttribute('aria-label', currentLanguage() === 'es' ? `Quitar ${entry.title}` : currentLanguage() === 'pt-BR' ? `Remover ${entry.title}` : `Remove ${entry.title}`);
      remove.addEventListener('click', () => toggleSaved(key));
      item.append(go, remove); content.append(item);
    });
  }
}

function toggleSaved(key) {
  if (saved.has(key)) saved.delete(key); else saved.add(key);
  try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch (_) {}
  updateSaved();
}

function openDrawer() { returnFocus = document.activeElement; drawer.hidden = false; backdrop.hidden = false; document.body.style.overflow = 'hidden'; $('#drawer-close').focus(); }
function closeDrawer() { drawer.hidden = true; backdrop.hidden = true; document.body.style.overflow = ''; if (returnFocus) returnFocus.focus(); }

document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => renderRhythm(button.dataset.open, true)));
document.querySelectorAll('.rhythm-card').forEach(card => card.addEventListener('click', event => {
  if (!event.target.closest('.save-button, .card-open')) renderRhythm(card.dataset.rhythm, true);
}));
document.querySelectorAll('[data-save]').forEach(button => button.addEventListener('click', () => toggleSaved(button.dataset.save)));
$('#saved-trigger').addEventListener('click', openDrawer);
$('#drawer-close').addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !drawer.hidden) closeDrawer();
  if (event.key === 'Tab' && !drawer.hidden) {
    const focusables = [...drawer.querySelectorAll('button, a[href]')];
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

renderRhythm(activeRhythm);
updateSaved();
document.addEventListener('latinidad:languagechange', () => { renderRhythm(activeRhythm); updateSaved(); });

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('has-motion');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold: 0.08, rootMargin: '0px 0px 35px 0px'});
  document.querySelectorAll('.reveal, .rhythm-card').forEach(el => revealObserver.observe(el));
}
