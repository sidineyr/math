import type {Lang} from './types';

const copy = {
  'pt-BR': {
    title: 'Acessos ao Math!',
    alt: 'Contador público de acessos ao Math!',
    note: 'Carregamentos do indicador desde 04/12/2026; não são pessoas únicas. Recarregar a página pode aumentar a contagem.',
    stats: 'Consultar estatísticas',
    privacy: 'Privacidade do contador',
    error: 'Contador temporariamente indisponível.'
  },
  en: {
    title: 'Math! page views',
    alt: 'Public Math! page-view counter',
    note: 'Badge loads since 4 December 2026; not unique people. Reloading the page may increase the count.',
    stats: 'View statistics',
    privacy: 'Counter privacy',
    error: 'Counter temporarily unavailable.'
  },
  es: {
    title: 'Accesos a Math!',
    alt: 'Contador público de accesos a Math!',
    note: 'Cargas del indicador desde el 04/12/2026; no son personas únicas. Recargar la página puede aumentar la cuenta.',
    stats: 'Consultar estadísticas',
    privacy: 'Privacidad del contador',
    error: 'Contador temporalmente no disponible.'
  }
};

/** The host lives outside #app, so route/language changes never reload the badge. */
export function mountAccessCounter(host: HTMLElement, location: Pick<Location, 'hostname'|'pathname'|'protocol'>) {
  if (location.protocol !== 'https:' || location.hostname !== 'sidineyr.github.io' || !location.pathname.startsWith('/math/')) {
    host.hidden = true;
    return (_lang: Lang) => {};
  }
  const doc = host.ownerDocument;
  const title = doc.createElement('strong');
  const badge = doc.createElement('img');
  const note = doc.createElement('p');
  const stats = doc.createElement('a');
  const privacy = doc.createElement('a');
  const error = doc.createElement('p');
  stats.href = 'https://hits.sh/sidineyr.github.io/math/';
  stats.target = '_blank';
  stats.rel = 'noopener noreferrer';
  privacy.href = '#/privacidade';
  badge.referrerPolicy = 'no-referrer';
  badge.height = 20;
  error.setAttribute('role', 'status');
  error.hidden = true;
  badge.addEventListener('error', () => { badge.hidden = true; error.hidden = false; });
  host.replaceChildren(title, badge, error, note, stats, privacy);
  host.hidden = false;
  const update = (lang: Lang) => {
    const text = copy[lang];
    title.textContent = text.title;
    badge.alt = text.alt;
    note.textContent = text.note;
    stats.textContent = text.stats;
    privacy.textContent = text.privacy;
    error.textContent = text.error;
  };
  update('pt-BR');
  // Fixed public key only: no notebook, search, hash, user identifier or secret.
  // Never add this SVG to the portfolio or to a metrics-refresh job.
  badge.src = 'https://hits.sh/sidineyr.github.io/math.svg?label=Math%21&color=153f35';
  return update;
}
