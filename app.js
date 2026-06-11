/* ============================================
   CONFIGURACION
   ============================================ */
var BASE_PATH = window.location.pathname.replace(/\/admin\/.*$/, '').replace(/\/[^/]*\.html$/, '').replace(/\/$/, '');
const CONFIG = {
    API_URL: BASE_PATH + '/api/get_partidos.php',
    DATA_FILE: BASE_PATH + '/data/partidos.json',
    USE_API: true
};

/* ============================================
   SVG PLACEHOLDER (solo para noticias)
   ============================================ */
const WORLD_CUP_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2"/><path d="M50 15 L58 28 L72 28 L62 38 L66 52 L54 44 L42 56 L38 42 L26 48 L32 36 L22 26 L36 24 Z" fill="rgba(255,255,255,0.25)"/><path d="M36 24 L46 15 L58 15 L50 28 L36 24" fill="rgba(255,255,255,0.15)"/><path d="M62 38 L72 28 L82 36 L76 50 L66 52 L62 38" fill="rgba(255,255,255,0.15)"/><path d="M32 36 L22 26 L14 34 L20 48 L26 48 L32 36" fill="rgba(255,255,255,0.15)"/><path d="M38 42 L42 56 L54 44 L38 42" fill="rgba(255,255,255,0.15)"/><path d="M50 85 L55 95 L50 105 L45 95 Z" fill="rgba(255,255,255,0.2)"/></svg>`;

/* ============================================
   CODIGOS DE PAISES
   ============================================ */
const COUNTRY_CODES = {
    'Mexico': 'mx', 'Sudafrica': 'za', 'Republica Checa': 'cz', 'Corea': 'kr',
    'Canada': 'ca', 'Bosnia-Herzegovina': 'ba', 'Qatar': 'qa', 'Suiza': 'ch',
    'Brasil': 'br', 'Marruecos': 'ma', 'Haiti': 'ht', 'Escocia': 'gb-sct',
    'Estados Unidos': 'us', 'Paraguay': 'py', 'Australia': 'au', 'Turquia': 'tr',
    'Alemania': 'de', 'Curazao': 'cw', 'Costa de Marfil': 'ci', 'Ecuador': 'ec',
    'Paises Bajos': 'nl', 'Japon': 'jp', 'Suecia': 'se', 'Tunez': 'tn',
    'Belgica': 'be', 'Egipto': 'eg', 'Iran': 'ir', 'Nueva Zelanda': 'nz',
    'Espana': 'es', 'Cabo Verde': 'cv', 'Arabia Saudita': 'sa', 'Uruguay': 'uy',
    'Francia': 'fr', 'Senegal': 'sn', 'Irak': 'iq', 'Noruega': 'no',
    'Argentina': 'ar', 'Argelia': 'dz', 'Austria': 'at', 'Jordania': 'jo',
    'Portugal': 'pt', 'Republica Democratica del Congo': 'cd', 'Uzbekistan': 'uz', 'Colombia': 'co',
    'Inglaterra': 'gb-eng', 'Croacia': 'hr', 'Ghana': 'gh', 'Panama': 'pa'
};

const FLAG_EMOJIS = {
    'mx': '&#127474;&#127485;', 'za': '&#127487;&#127462;', 'cz': '&#127464;&#127487;',
    'kr': '&#127472;&#127479;', 'ca': '&#127464;&#127462;', 'ba': '&#127463;&#127462;',
    'qa': '&#127478;&#127462;', 'ch': '&#127464;&#127479;', 'br': '&#127463;&#127479;',
    'ma': '&#127474;&#127462;', 'ht': '&#127469;&#127481;', 'gb-sct': '&#127486;&#127473;',
    'us': '&#127482;&#127480;', 'py': '&#127477;&#127486;', 'au': '&#127462;&#127482;',
    'tr': '&#127481;&#127479;', 'de': '&#127465;&#127466;', 'cw': '&#127464;&#12484;',
    'ci': '&#127464;&#12470;', 'ec': '&#127466;&#127464;', 'nl': '&#127475;&#127473;',
    'jp': '&#127471;&#127477;', 'se': '&#127480;&#127466;', 'tn': '&#127481;&#127475;',
    'be': '&#127463;&#127466;', 'eg': '&#127466;&#127468;', 'ir': '&#127470;&#127479;',
    'nz': '&#127475;&#127487;', 'es': '&#127466;&#127480;', 'cv': '&#127464;&#127483;',
    'sa': '&#127480;&#127462;', 'uy': '&#127482;&#127486;', 'fr': '&#127467;&#127479;',
    'sn': '&#127480;&#127475;', 'iq': '&#127470;&#127478;', 'no': '&#127475;&#127476;',
    'ar': '&#127462;&#127479;', 'dz': '&#127465;&#127487;', 'at': '&#127462;&#127481;',
    'jo': '&#127471;&#127476;', 'pt': '&#127477;&#127481;', 'cd': '&#127464;&#12465;',
    'uz': '&#127482;&#127487;', 'co': '&#127464;&#127476;', 'gb-eng': '&#127468;&#127463;',
    'hr': '&#127469;&#127479;', 'gh': '&#127468;&#12469;', 'pa': '&#127477;&#127462;'
};

function getFlagHTML(teamName, size = 'default') {
    const code = COUNTRY_CODES[teamName];
    const emoji = code ? (FLAG_EMOJIS[code] || '&#127760;') : '&#127760;';
    const url = code ? `https://flagcdn.com/w80/${code}.png` : null;

    if (url) {
        if (size === 'mexico') return `<div class="mexico-team-flag"><img src="${url}" alt="${teamName}" loading="lazy"></div>`;
        if (size === 'group') return `<div class="group-match-flag"><img src="${url}" alt="${teamName}" loading="lazy"></div>`;
        if (size === 'knockout') return `<div class="knockout-team-flag"><img src="${url}" alt="${teamName}" loading="lazy"></div>`;
        if (size === 'final') return `<div class="final-flag"><img src="${url}" alt="${teamName}" loading="lazy"></div>`;
    }
    if (size === 'mexico') return `<div class="mexico-team-flag-fallback">${emoji}</div>`;
    if (size === 'group') return `<div class="group-match-flag-fallback">${emoji}</div>`;
    if (size === 'knockout') return `<div class="knockout-team-flag-fallback">${emoji}</div>`;
    if (size === 'final') return `<div class="final-flag-fallback">${emoji}</div>`;
    return `<span>${emoji}</span>`;
}

/* ============================================
   FIXTURE REAL - GRUPOS
   ============================================ */
const GROUPS = {
    'A': { teams: ['Mexico', 'Sudafrica', 'Republica Checa', 'Corea'], matches: [
        { local: 'Mexico', visitante: 'Sudafrica', fecha: '2026-06-11', hora: '13:00' },
        { local: 'Republica Checa', visitante: 'Corea', fecha: '2026-06-11', hora: '16:00' },
        { local: 'Republica Checa', visitante: 'Sudafrica', fecha: '2026-06-18', hora: '13:00' },
        { local: 'Mexico', visitante: 'Corea', fecha: '2026-06-18', hora: '19:00' },
        { local: 'Republica Checa', visitante: 'Mexico', fecha: '2026-06-24', hora: '19:00' },
        { local: 'Sudafrica', visitante: 'Corea', fecha: '2026-06-24', hora: '19:00' }
    ]},
    'B': { teams: ['Canada', 'Bosnia-Herzegovina', 'Qatar', 'Suiza'], matches: [
        { local: 'Canada', visitante: 'Bosnia-Herzegovina', fecha: '2026-06-12', hora: '13:00' },
        { local: 'Qatar', visitante: 'Suiza', fecha: '2026-06-13', hora: '13:00' },
        { local: 'Suiza', visitante: 'Bosnia-Herzegovina', fecha: '2026-06-18', hora: '13:00' },
        { local: 'Canada', visitante: 'Qatar', fecha: '2026-06-18', hora: '16:00' },
        { local: 'Suiza', visitante: 'Canada', fecha: '2026-06-24', hora: '13:00' },
        { local: 'Bosnia-Herzegovina', visitante: 'Qatar', fecha: '2026-06-24', hora: '13:00' }
    ]},
    'C': { teams: ['Brasil', 'Marruecos', 'Haiti', 'Escocia'], matches: [
        { local: 'Brasil', visitante: 'Marruecos', fecha: '2026-06-13', hora: '16:00' },
        { local: 'Haiti', visitante: 'Escocia', fecha: '2026-06-13', hora: '19:00' },
        { local: 'Brasil', visitante: 'Haiti', fecha: '2026-06-19', hora: '19:00' },
        { local: 'Escocia', visitante: 'Marruecos', fecha: '2026-06-19', hora: '16:00' },
        { local: 'Escocia', visitante: 'Brasil', fecha: '2026-06-24', hora: '16:00' },
        { local: 'Marruecos', visitante: 'Haiti', fecha: '2026-06-24', hora: '19:00' }
    ]},
    'D': { teams: ['Estados Unidos', 'Paraguay', 'Australia', 'Turquia'], matches: [
        { local: 'Estados Unidos', visitante: 'Paraguay', fecha: '2026-06-12', hora: '19:00' },
        { local: 'Australia', visitante: 'Turquia', fecha: '2026-06-13', hora: '19:00' },
        { local: 'Turquia', visitante: 'Paraguay', fecha: '2026-06-19', hora: '16:00' },
        { local: 'Estados Unidos', visitante: 'Australia', fecha: '2026-06-19', hora: '13:00' },
        { local: 'Turquia', visitante: 'Estados Unidos', fecha: '2026-06-25', hora: '19:00' },
        { local: 'Paraguay', visitante: 'Australia', fecha: '2026-06-25', hora: '19:00' }
    ]},
    'E': { teams: ['Alemania', 'Curazao', 'Costa de Marfil', 'Ecuador'], matches: [
        { local: 'Alemania', visitante: 'Curazao', fecha: '2026-06-14', hora: '11:00' },
        { local: 'Costa de Marfil', visitante: 'Ecuador', fecha: '2026-06-14', hora: '17:00' },
        { local: 'Alemania', visitante: 'Costa de Marfil', fecha: '2026-06-20', hora: '14:00' },
        { local: 'Ecuador', visitante: 'Curazao', fecha: '2026-06-20', hora: '18:00' },
        { local: 'Ecuador', visitante: 'Alemania', fecha: '2026-06-25', hora: '14:00' },
        { local: 'Curazao', visitante: 'Costa de Marfil', fecha: '2026-06-25', hora: '14:00' }
    ]},
    'F': { teams: ['Paises Bajos', 'Japon', 'Suecia', 'Tunez'], matches: [
        { local: 'Paises Bajos', visitante: 'Japon', fecha: '2026-06-14', hora: '14:00' },
        { local: 'Suecia', visitante: 'Tunez', fecha: '2026-06-14', hora: '20:00' },
        { local: 'Paises Bajos', visitante: 'Suecia', fecha: '2026-06-20', hora: '14:00' },
        { local: 'Tunez', visitante: 'Japon', fecha: '2026-06-20', hora: '20:00' },
        { local: 'Tunez', visitante: 'Paises Bajos', fecha: '2026-06-25', hora: '17:00' },
        { local: 'Japon', visitante: 'Suecia', fecha: '2026-06-25', hora: '17:00' }
    ]},
    'G': { teams: ['Belgica', 'Egipto', 'Iran', 'Nueva Zelanda'], matches: [
        { local: 'Belgica', visitante: 'Egipto', fecha: '2026-06-15', hora: '13:00' },
        { local: 'Iran', visitante: 'Nueva Zelanda', fecha: '2026-06-15', hora: '19:00' },
        { local: 'Belgica', visitante: 'Iran', fecha: '2026-06-21', hora: '13:00' },
        { local: 'Nueva Zelanda', visitante: 'Egipto', fecha: '2026-06-21', hora: '19:00' },
        { local: 'Nueva Zelanda', visitante: 'Belgica', fecha: '2026-06-26', hora: '21:00' },
        { local: 'Egipto', visitante: 'Iran', fecha: '2026-06-26', hora: '21:00' }
    ]},
    'H': { teams: ['Espana', 'Cabo Verde', 'Arabia Saudita', 'Uruguay'], matches: [
        { local: 'Espana', visitante: 'Cabo Verde', fecha: '2026-06-15', hora: '10:00' },
        { local: 'Arabia Saudita', visitante: 'Uruguay', fecha: '2026-06-15', hora: '16:00' },
        { local: 'Espana', visitante: 'Arabia Saudita', fecha: '2026-06-21', hora: '10:00' },
        { local: 'Uruguay', visitante: 'Cabo Verde', fecha: '2026-06-21', hora: '16:00' },
        { local: 'Uruguay', visitante: 'Espana', fecha: '2026-06-26', hora: '18:00' },
        { local: 'Cabo Verde', visitante: 'Arabia Saudita', fecha: '2026-06-26', hora: '18:00' }
    ]},
    'I': { teams: ['Francia', 'Senegal', 'Irak', 'Noruega'], matches: [
        { local: 'Francia', visitante: 'Senegal', fecha: '2026-06-16', hora: '13:00' },
        { local: 'Irak', visitante: 'Noruega', fecha: '2026-06-16', hora: '16:00' },
        { local: 'Francia', visitante: 'Irak', fecha: '2026-06-22', hora: '16:00' },
        { local: 'Noruega', visitante: 'Senegal', fecha: '2026-06-22', hora: '18:00' },
        { local: 'Noruega', visitante: 'Francia', fecha: '2026-06-26', hora: '13:00' },
        { local: 'Senegal', visitante: 'Irak', fecha: '2026-06-26', hora: '13:00' }
    ]},
    'J': { teams: ['Argentina', 'Argelia', 'Austria', 'Jordania'], matches: [
        { local: 'Argentina', visitante: 'Argelia', fecha: '2026-06-16', hora: '19:00' },
        { local: 'Austria', visitante: 'Jordania', fecha: '2026-06-16', hora: '20:00' },
        { local: 'Argentina', visitante: 'Austria', fecha: '2026-06-22', hora: '11:00' },
        { local: 'Jordania', visitante: 'Argelia', fecha: '2026-06-22', hora: '21:00' },
        { local: 'Jordania', visitante: 'Argentina', fecha: '2026-06-27', hora: '19:00' },
        { local: 'Argelia', visitante: 'Austria', fecha: '2026-06-27', hora: '19:00' }
    ]},
    'K': { teams: ['Portugal', 'Republica Democratica del Congo', 'Uzbekistan', 'Colombia'], matches: [
        { local: 'Portugal', visitante: 'Republica Democratica del Congo', fecha: '2026-06-17', hora: '11:00' },
        { local: 'Uzbekistan', visitante: 'Colombia', fecha: '2026-06-17', hora: '20:00' },
        { local: 'Portugal', visitante: 'Uzbekistan', fecha: '2026-06-23', hora: '11:00' },
        { local: 'Colombia', visitante: 'Republica Democratica del Congo', fecha: '2026-06-23', hora: '20:00' },
        { local: 'Colombia', visitante: 'Portugal', fecha: '2026-06-27', hora: '17:30' },
        { local: 'Republica Democratica del Congo', visitante: 'Uzbekistan', fecha: '2026-06-27', hora: '17:30' }
    ]},
    'L': { teams: ['Inglaterra', 'Croacia', 'Ghana', 'Panama'], matches: [
        { local: 'Inglaterra', visitante: 'Croacia', fecha: '2026-06-17', hora: '14:00' },
        { local: 'Ghana', visitante: 'Panama', fecha: '2026-06-17', hora: '17:00' },
        { local: 'Inglaterra', visitante: 'Ghana', fecha: '2026-06-23', hora: '14:00' },
        { local: 'Panama', visitante: 'Croacia', fecha: '2026-06-23', hora: '17:00' },
        { local: 'Panama', visitante: 'Inglaterra', fecha: '2026-06-27', hora: '15:00' },
        { local: 'Croacia', visitante: 'Ghana', fecha: '2026-06-27', hora: '15:00' }
    ]}
};

/* ============================================
   ESTADO
   ============================================ */
let partidos = [];
let noticias = [];
let currentSection = 'mexico';

/* ============================================
   CALCULAR POSICIONES AUTOMATICAS
   ============================================ */
function calculateStandings(teams, matches) {
    const table = {};
    teams.forEach(t => { table[t] = { team: t, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, points: 0 }; });

    matches.forEach(m => {
        const found = partidos.find(p => p.local === m.local && p.visitante === m.visitante && p.fecha === m.fecha);
        const data = found || { resultado: null, estado: 'proximo' };
        if (!data.resultado || data.estado !== 'final') return;
        const [gl, ga] = data.resultado.split('-').map(Number);
        if (isNaN(gl) || isNaN(ga)) return;
        table[m.local].played++; table[m.visitante].played++;
        table[m.local].gf += gl; table[m.local].ga += ga;
        table[m.visitante].gf += ga; table[m.visitante].ga += gl;
        if (gl > ga) { table[m.local].won++; table[m.local].points += 3; table[m.visitante].lost++; }
        else if (gl < ga) { table[m.visitante].won++; table[m.visitante].points += 3; table[m.local].lost++; }
        else { table[m.local].drawn++; table[m.visitante].drawn++; table[m.local].points++; table[m.visitante].points++; }
    });

    return Object.values(table).sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        const dgA = a.gf - a.ga, dgB = b.gf - b.ga;
        if (dgB !== dgA) return dgB - dgA;
        return b.gf - a.gf;
    });
}

/* ============================================
   INICIALIZACION
   ============================================ */
document.addEventListener('DOMContentLoaded', () => { loadPartidos(); loadNoticias(); });

async function loadPartidos() {
    try {
        if (CONFIG.USE_API) {
            const r = await fetch(CONFIG.API_URL); partidos = await r.json();
        } else {
            const r = await fetch(CONFIG.DATA_FILE); partidos = await r.json();
        }
        renderAll();
    } catch (e) { console.error('Error:', e); }
}

async function loadNoticias() {
    try {
        if (CONFIG.USE_API) {
            const r = await fetch(BASE_PATH + '/api/get_noticias.php'); noticias = await r.json();
        } else {
            const r = await fetch(BASE_PATH + '/data/noticias.json'); noticias = await r.json();
        }
        renderNoticias();
    } catch (e) { console.error('Error noticias:', e); }
}

function renderAll() { renderMexico(); renderGroups(); renderKnockout('octavos'); renderKnockout('cuartos'); renderKnockout('semifinales'); renderFinal(); navigateTo('mexico'); }

function navigateTo(section) {
    currentSection = section;
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.section === section));
    const el = document.getElementById(`section-${section}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ============================================
   MEXICO
   ============================================ */
function renderMexico() {
    const container = document.getElementById('mexico-matches');
    if (!container) return;
    const mx = partidos.filter(p => p.local === 'Mexico' || p.visitante === 'Mexico').sort((a, b) => new Date(a.fecha + 'T' + a.hora) - new Date(b.fecha + 'T' + b.hora));

    if (!mx.length) { container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">&#127474;&#127485;</div><p>No hay partidos de Mexico</p></div>'; return; }

    container.innerHTML = mx.map(m => {
        const isHome = m.local === 'Mexico';
        const sc = m.estado === 'en juego' ? 'en-juego' : m.estado.toLowerCase();
        const [gl, ga] = m.resultado ? m.resultado.split('-').map(Number) : [0, 0];
        const hasUrl = m.url && m.url.trim();
        const isFinal = m.resultado && m.estado === 'final';

        return `<div class="mexico-match-card ${isHome ? 'is-mexico-home' : ''}" ${hasUrl ? `onclick="window.open('${m.url}','_blank')"` : ''} style="${hasUrl ? 'cursor:pointer' : ''}">
            <div class="mexico-match-header">
                <span class="mexico-match-date">${formatDateShort(m.fecha)} &middot; ${m.hora} hrs</span>
                <span class="mexico-match-status ${sc}">${m.estado.toUpperCase()}</span>
            </div>
            <div class="mexico-match-body">
                <div class="mexico-match-teams">
                    <div class="mexico-match-team home">
                        ${getFlagHTML(m.local, 'mexico')}
                        <span class="mexico-team-name ${isHome ? 'highlight' : ''}">${m.local}</span>
                    </div>
                    ${isFinal ? `<div class="mexico-match-score"><span class="mexico-score-number">${gl}</span><span class="mexico-score-divider">-</span><span class="mexico-score-number">${ga}</span></div>` : `<span class="mexico-match-vs">VS</span>`}
                    <div class="mexico-match-team away">
                        ${getFlagHTML(m.visitante, 'mexico')}
                        <span class="mexico-team-name ${!isHome ? 'highlight' : ''}">${m.visitante}</span>
                    </div>
                </div>
            </div>
            ${hasUrl ? `<div class="mexico-match-footer"><a href="${m.url}" class="btn-coverage" target="_blank" rel="noopener" onclick="event.stopPropagation()">Leer cobertura</a></div>` : ''}
        </div>`;
    }).join('');
}

/* ============================================
   GRUPOS
   ============================================ */
function renderGroups() {
    const container = document.getElementById('groups-container');
    container.innerHTML = Object.entries(GROUPS).map(([letter, group]) => {
        const standings = calculateStandings(group.teams, group.matches);
        const enriched = group.matches.map(gm => {
            const found = partidos.find(p => p.local === gm.local && p.visitante === gm.visitante && p.fecha === gm.fecha);
            return found ? { ...gm, ...found } : { ...gm, resultado: null, estado: 'proximo', url: '' };
        });

        return `<div class="group-card" id="group-${letter}">
            <div class="group-header" onclick="toggleGroup('${letter}')">
                <div class="group-header-left"><div class="group-letter">${letter}</div><span class="group-name">Grupo ${letter}</span></div>
                <span class="group-toggle">&#9660;</span>
            </div>
            <div class="group-content">
                <div class="group-standings">
                    <table class="standings-table">
                        <thead><tr><th>#</th><th>Equipo</th><th>PJ</th><th>PTS</th></tr></thead>
                        <tbody>${standings.map((s, i) => `<tr class="${i < 2 ? 'qualified' : ''}"><td>${i + 1}</td><td>${s.team}</td><td>${s.played}</td><td><strong>${s.points}</strong></td></tr>`).join('')}</tbody>
                    </table>
                </div>
                <div class="group-matches">${enriched.map(m => {
                    const sc = m.estado === 'en juego' ? 'en-juego' : m.estado.toLowerCase();
                    const hasUrl = m.url && m.url.trim();
                    return `<div class="group-match" ${hasUrl ? `onclick="window.open('${m.url}','_blank')"` : ''} style="${hasUrl ? 'cursor:pointer' : ''}">
                        <div class="group-match-teams">
                            <div class="group-match-team home">${getFlagHTML(m.local, 'group')}<span>${m.local}</span></div>
                            <div class="group-match-team away">${getFlagHTML(m.visitante, 'group')}<span>${m.visitante}</span></div>
                        </div>
                        <div class="group-match-info">
                            ${m.resultado ? `<div class="group-match-score">${m.resultado}</div>` : `<div class="group-match-time">${m.hora}</div>`}
                            <span class="group-match-status ${sc}">${m.estado}</span>
                        </div>
                    </div>`;
                }).join('')}</div>
            </div>
        </div>`;
    }).join('');
    const gA = document.getElementById('group-A'); if (gA) gA.classList.add('open');
}

function toggleGroup(l) { const c = document.getElementById(`group-${l}`); if (c) c.classList.toggle('open'); }

/* ============================================
   ELIMINATORIAS
   ============================================ */
function renderKnockout(stage) {
    const container = document.getElementById(`${stage}-matches`);
    if (!container) return;
    let stageMatches = [];
    if (stage === 'octavos') stageMatches = partidos.filter(p => p.local.includes('Octavo'));
    else if (stage === 'cuartos') stageMatches = partidos.filter(p => p.local.includes('Cuartos'));
    else if (stage === 'semifinales') stageMatches = partidos.filter(p => p.local.includes('Semifinal'));

    if (!stageMatches.length) { container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">&#11014;</div><p>Por definir</p></div>'; return; }

    container.innerHTML = stageMatches.map(m => {
        const sc = m.estado === 'en juego' ? 'en-juego' : m.estado.toLowerCase();
        const [gl, ga] = m.resultado ? m.resultado.split('-').map(Number) : [0, 0];
        const hasUrl = m.url && m.url.trim();
        const isFinal = m.resultado && m.estado === 'final';
        const lw = isFinal && gl > ga, aw = isFinal && ga > gl;

        return `<div class="knockout-card" ${hasUrl ? `onclick="window.open('${m.url}','_blank')"` : ''} style="${hasUrl ? 'cursor:pointer' : ''}">
            <div class="knockout-header"><span class="knockout-label">${m.local} vs ${m.visitante}</span><span class="knockout-status ${sc}">${m.estado}</span></div>
            <div class="knockout-body">
                <div class="knockout-teams">
                    <div class="knockout-team"><div class="knockout-team-info">${getFlagHTML(m.local, 'knockout')}<span class="knockout-team-name ${lw ? 'winner' : ''}">${m.local}</span></div>${isFinal ? `<span class="knockout-team-score ${lw ? 'winner' : ''}">${gl}</span>` : ''}</div>
                    <div class="knockout-vs">VS</div>
                    <div class="knockout-team"><div class="knockout-team-info">${getFlagHTML(m.visitante, 'knockout')}<span class="knockout-team-name ${aw ? 'winner' : ''}">${m.visitante}</span></div>${isFinal ? `<span class="knockout-team-score ${aw ? 'winner' : ''}">${ga}</span>` : ''}</div>
                </div>
            </div>
            ${hasUrl ? `<div class="knockout-footer"><a href="${m.url}" class="btn-coverage" target="_blank" rel="noopener" onclick="event.stopPropagation()">Leer cobertura</a></div>` : ''}
        </div>`;
    }).join('');
}

function renderFinal() {
    const container = document.getElementById('final-container');
    if (!container) return;
    const finals = partidos.filter(p => p.local === 'FINAL');
    if (!finals.length) { container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">&#127941;</div><p>Por definir</p></div>'; return; }

    const m = finals[0];
    const [gl, ga] = m.resultado ? m.resultado.split('-').map(Number) : [0, 0];
    const hasUrl = m.url && m.url.trim();
    const isFinal = m.resultado && m.estado === 'final';

    container.innerHTML = `<div class="final-card" ${hasUrl ? `onclick="window.open('${m.url}','_blank')"` : ''} style="${hasUrl ? 'cursor:pointer' : ''}">
        <div class="final-content">
            <div class="final-badge"><span class="final-badge-text">&#127941; GRAN FINAL</span></div>
            <div class="final-teams">
                <div class="final-team home">${getFlagHTML(m.local, 'final')}<span class="final-team-name">${m.local}</span></div>
                ${isFinal ? `<div class="final-score"><span class="final-score-number">${gl}</span><span class="final-score-divider">-</span><span class="final-score-number">${ga}</span></div>` : `<span class="final-vs">VS</span>`}
                <div class="final-team away">${getFlagHTML(m.visitante, 'final')}<span class="final-team-name">${m.visitante}</span></div>
            </div>
            <div class="final-time">${m.fecha} &middot; ${m.hora} hrs</div>
            ${hasUrl ? `<a href="${m.url}" class="btn-final" target="_blank" rel="noopener" onclick="event.stopPropagation()">Leer cobertura</a>` : `<button class="btn-final disabled" disabled>Sin cobertura</button>`}
        </div>
    </div>`;
}

/* ============================================
   NOTICIAS
   ============================================ */
function renderNoticias() {
    const container = document.getElementById('noticias-scroll');
    if (!container) return;
    const active = noticias.filter(n => n.activo !== false).sort((a, b) => (a.orden || 0) - (b.orden || 0)).slice(0, 6);
    if (!active.length) { container.innerHTML = ''; return; }

    container.innerHTML = active.map(n => `
        <div class="news-card" onclick="window.open('${n.url}','_blank')">
            ${n.imagen ? `<img src="${n.imagen}" alt="${n.titulo}" class="news-image" loading="lazy" onerror="this.style.display='none'">` : `<div class="news-image-placeholder">${WORLD_CUP_SVG}</div>`}
            <div class="news-body">
                <h3 class="news-title">${n.titulo}</h3>
                <span class="news-link">Leer nota &rarr;</span>
            </div>
        </div>
    `).join('');
}

/* ============================================
   UTILIDADES
   ============================================ */
function formatDateShort(d) {
    const m = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    const [y, mo, dy] = d.split('-');
    return `${parseInt(dy)} ${m[parseInt(mo)-1]}`;
}

function shareFacebook() { window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank', 'width=600,height=400'); }
function shareWhatsApp() { window.open(`https://wa.me/?text=${encodeURIComponent(`Mundial 2026 - Municipios Puebla\n\n${window.location.href}`)}`, '_blank'); }
function shareTwitter() { window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent('Mundial 2026')}&url=${encodeURIComponent(window.location.href)}`, '_blank', 'width=600,height=400'); }
