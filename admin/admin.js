var BASE_PATH = window.location.pathname.replace(/\/admin\/.*$/, '').replace(/\/[^/]*\.html$/, '').replace(/\/$/, '');
const ADMIN_API = {
    partidos: BASE_PATH + '/api/update_partido.php',
    noticias: BASE_PATH + '/api/update_noticia.php',
    getNoticias: BASE_PATH + '/api/get_noticias.php'
};

function escapeAttr(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function adminMatchFields(m) {
    const matchId = escapeAttr(m.match_id);
    const resultado = escapeAttr(m.resultado || '');
    const url = escapeAttr(m.url || '');
    const estado = m.estado || 'proximo';

    return `<div class="admin-edit-fields" onclick="event.stopPropagation()">
        <div class="admin-field">
            <label>Resultado</label>
            <input type="text" class="input-resultado" value="${resultado}" placeholder="2-1">
        </div>
        <div class="admin-field">
            <label>Estado</label>
            <select class="input-estado">
                <option value="proximo" ${estado === 'proximo' ? 'selected' : ''}>Proximo</option>
                <option value="en juego" ${estado === 'en juego' ? 'selected' : ''}>En juego</option>
                <option value="final" ${estado === 'final' ? 'selected' : ''}>Final</option>
            </select>
        </div>
        <div class="admin-field admin-field-url">
            <label>URL</label>
            <input type="url" class="input-url" value="${url}" placeholder="https://...">
        </div>
        <button class="btn-save" type="button" onclick="saveAdminMatch(this)" data-save-match="${matchId}">Guardar</button>
    </div>`;
}

function adminNewsFields(n) {
    const newsId = escapeAttr(n.id);
    const titulo = escapeAttr(n.titulo || '');
    const url = escapeAttr(n.url || '');
    const imagen = escapeAttr(n.imagen || '');

    return `<div class="admin-edit-fields admin-news-fields" onclick="event.stopPropagation()">
        <div class="admin-field full-width">
            <label>Titulo</label>
            <input type="text" class="input-titulo" value="${titulo}" placeholder="Titulo de la noticia">
        </div>
        <div class="admin-field full-width">
            <label>URL</label>
            <input type="url" class="input-url" value="${url}" placeholder="https://municipiospuebla.mx/nota/...">
        </div>
        <div class="admin-field full-width">
            <label>Imagen</label>
            <div class="imagen-upload-wrapper">
                <img class="imagen-preview" src="${imagen || ''}" style="${imagen ? '' : 'display:none'}">
                <input type="file" class="input-imagen-file" accept="image/*">
                <input type="hidden" class="input-imagen" value="${imagen}">
            </div>
        </div>
        <button class="btn-save" type="button" onclick="saveAdminNews(this)" data-save-news="${newsId}">Guardar</button>
    </div>`;
}

async function loadNoticias() {
    try {
        const r = await fetch(ADMIN_API.getNoticias);
        noticias = await r.json();
        renderNoticias();
    } catch (e) {
        console.error('Error noticias:', e);
    }
}

function renderMexico() {
    const container = document.getElementById('mexico-matches');
    if (!container) return;
    const mx = partidos
        .filter(p => p.local === 'Mexico' || p.visitante === 'Mexico')
        .sort((a, b) => new Date(a.fecha + 'T' + a.hora) - new Date(b.fecha + 'T' + b.hora));

    if (!mx.length) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">&#127474;&#127485;</div><p>No hay partidos de Mexico</p></div>';
        return;
    }

    container.innerHTML = mx.map(m => {
        const isHome = m.local === 'Mexico';
        const sc = m.estado === 'en juego' ? 'en-juego' : m.estado.toLowerCase();
        const [gl, ga] = m.resultado ? m.resultado.split('-').map(Number) : [0, 0];
        const hasUrl = m.url && m.url.trim();
        const isFinal = m.resultado && m.estado === 'final';

        return `<div class="mexico-match-card ${isHome ? 'is-mexico-home' : ''}" data-match-id="${escapeAttr(m.match_id)}" ${hasUrl ? `onclick="window.open('${m.url}','_blank')"` : ''} style="${hasUrl ? 'cursor:pointer' : ''}">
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
            ${adminMatchFields(m)}
        </div>`;
    }).join('');
}

function renderGroups() {
    const container = document.getElementById('groups-container');
    if (!container) return;

    container.innerHTML = Object.entries(GROUPS).map(([letter, group]) => {
        const groupMatches = partidos
            .filter(p => p.grupo === letter)
            .sort((a, b) => new Date(a.fecha + 'T' + a.hora) - new Date(b.fecha + 'T' + b.hora));
        const standings = calculateStandings(group.teams, groupMatches);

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
                <div class="group-matches">${groupMatches.map(m => {
                    const sc = m.estado === 'en juego' ? 'en-juego' : m.estado.toLowerCase();
                    const hasUrl = m.url && m.url.trim();
                    return `<div class="group-match admin-editable-match" data-match-id="${escapeAttr(m.match_id)}" ${hasUrl ? `onclick="window.open('${m.url}','_blank')"` : ''} style="${hasUrl ? 'cursor:pointer' : ''}">
                        <div class="group-match-teams">
                            <div class="group-match-team home">${getFlagHTML(m.local, 'group')}<span>${m.local}</span></div>
                            <div class="group-match-team away">${getFlagHTML(m.visitante, 'group')}<span>${m.visitante}</span></div>
                        </div>
                        <div class="group-match-info">
                            ${m.resultado ? `<div class="group-match-score">${m.resultado}</div>` : `<div class="group-match-time">${m.hora}</div>`}
                            <span class="group-match-status ${sc}">${m.estado}</span>
                        </div>
                        ${adminMatchFields(m)}
                    </div>`;
                }).join('')}</div>
            </div>
        </div>`;
    }).join('');
    const gA = document.getElementById('group-A');
    if (gA) gA.classList.add('open');
}

function renderKnockout(stage) {
    const container = document.getElementById(`${stage}-matches`);
    if (!container) return;
    let stageMatches = [];
    if (stage === 'octavos') stageMatches = partidos.filter(p => p.local.includes('Octavo'));
    else if (stage === 'cuartos') stageMatches = partidos.filter(p => p.local.includes('Cuartos'));
    else if (stage === 'semifinales') stageMatches = partidos.filter(p => p.local.includes('Semifinal'));

    if (!stageMatches.length) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">&#11014;</div><p>Por definir</p></div>';
        return;
    }

    container.innerHTML = stageMatches.map(m => {
        const sc = m.estado === 'en juego' ? 'en-juego' : m.estado.toLowerCase();
        const [gl, ga] = m.resultado ? m.resultado.split('-').map(Number) : [0, 0];
        const hasUrl = m.url && m.url.trim();
        const isFinal = m.resultado && m.estado === 'final';
        const lw = isFinal && gl > ga;
        const aw = isFinal && ga > gl;

        return `<div class="knockout-card" data-match-id="${escapeAttr(m.match_id)}" ${hasUrl ? `onclick="window.open('${m.url}','_blank')"` : ''} style="${hasUrl ? 'cursor:pointer' : ''}">
            <div class="knockout-header"><span class="knockout-label">${m.local} vs ${m.visitante}</span><span class="knockout-status ${sc}">${m.estado}</span></div>
            <div class="knockout-body">
                <div class="knockout-teams">
                    <div class="knockout-team"><div class="knockout-team-info">${getFlagHTML(m.local, 'knockout')}<span class="knockout-team-name ${lw ? 'winner' : ''}">${m.local}</span></div>${isFinal ? `<span class="knockout-team-score ${lw ? 'winner' : ''}">${gl}</span>` : ''}</div>
                    <div class="knockout-vs">VS</div>
                    <div class="knockout-team"><div class="knockout-team-info">${getFlagHTML(m.visitante, 'knockout')}<span class="knockout-team-name ${aw ? 'winner' : ''}">${m.visitante}</span></div>${isFinal ? `<span class="knockout-team-score ${aw ? 'winner' : ''}">${ga}</span>` : ''}</div>
                </div>
            </div>
            ${hasUrl ? `<div class="knockout-footer"><a href="${m.url}" class="btn-coverage" target="_blank" rel="noopener" onclick="event.stopPropagation()">Leer cobertura</a></div>` : ''}
            ${adminMatchFields(m)}
        </div>`;
    }).join('');
}

function renderFinal() {
    const container = document.getElementById('final-container');
    if (!container) return;
    const finals = partidos.filter(p => p.local === 'FINAL');
    if (!finals.length) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">&#127941;</div><p>Por definir</p></div>';
        return;
    }

    const m = finals[0];
    const [gl, ga] = m.resultado ? m.resultado.split('-').map(Number) : [0, 0];
    const hasUrl = m.url && m.url.trim();
    const isFinal = m.resultado && m.estado === 'final';

    container.innerHTML = `<div class="final-card" data-match-id="${escapeAttr(m.match_id)}" ${hasUrl ? `onclick="window.open('${m.url}','_blank')"` : ''} style="${hasUrl ? 'cursor:pointer' : ''}">
        <div class="final-content">
            <div class="final-badge"><span class="final-badge-text">&#127941; GRAN FINAL</span></div>
            <div class="final-teams">
                <div class="final-team home">${getFlagHTML(m.local, 'final')}<span class="final-team-name">${m.local}</span></div>
                ${isFinal ? `<div class="final-score"><span class="final-score-number">${gl}</span><span class="final-score-divider">-</span><span class="final-score-number">${ga}</span></div>` : `<span class="final-vs">VS</span>`}
                <div class="final-team away">${getFlagHTML(m.visitante, 'final')}<span class="final-team-name">${m.visitante}</span></div>
            </div>
            ${hasUrl ? `<a href="${m.url}" class="btn-final-coverage" target="_blank" rel="noopener" onclick="event.stopPropagation()">Leer cobertura de la final</a>` : ''}
        </div>
        ${adminMatchFields(m)}
    </div>`;
}

function renderNoticias() {
    const container = document.getElementById('noticias-scroll');
    if (!container) return;
    const active = noticias
        .filter(n => n.activo !== false)
        .sort((a, b) => (a.orden || 0) - (b.orden || 0))
        .slice(0, 6);

    if (!active.length) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = active.map(n => `
        <div class="news-card" data-news-id="${escapeAttr(n.id)}" onclick="window.open('${n.url}','_blank')">
            ${n.imagen ? `<img src="${n.imagen}" alt="${escapeAttr(n.titulo)}" class="news-image" loading="lazy" onerror="this.style.display='none'">` : `<div class="news-image-placeholder">${WORLD_CUP_SVG}</div>`}
            <div class="news-body">
                <h3 class="news-title">${n.titulo}</h3>
                <span class="news-link">Leer nota &rarr;</span>
                ${adminNewsFields(n)}
            </div>
        </div>
    `).join('');
}

async function saveAdminMatch(btn) {
    const card = btn.closest('[data-match-id]');
    const fields = btn.closest('.admin-edit-fields');
    const payload = {
        match_id: card.dataset.matchId,
        resultado: fields.querySelector('.input-resultado').value.trim(),
        estado: fields.querySelector('.input-estado').value,
        url: fields.querySelector('.input-url').value.trim()
    };

    await postAdminPayload(btn, ADMIN_API.partidos, payload);
}

async function saveAdminNews(btn) {
    const card = btn.closest('[data-news-id]');
    const fields = btn.closest('.admin-edit-fields');
    const payload = {
        id: Number(card.dataset.newsId),
        titulo: fields.querySelector('.input-titulo').value.trim(),
        url: fields.querySelector('.input-url').value.trim(),
        imagen: fields.querySelector('.input-imagen').value.trim()
    };

    await postAdminPayload(btn, ADMIN_API.noticias, payload);
}

document.addEventListener('change', function(e) {
    if (e.target.matches('.input-imagen-file')) {
        const file = e.target.files[0];
        if (!file) return;
        const wrapper = e.target.closest('.imagen-upload-wrapper');
        const preview = wrapper.querySelector('.imagen-preview');
        const hidden = wrapper.querySelector('.input-imagen');
        const reader = new FileReader();
        reader.onload = function(ev) {
            preview.src = ev.target.result;
            preview.style.display = '';
            hidden.value = ev.target.result;
        };
        reader.readAsDataURL(file);
    }
});

async function postAdminPayload(btn, endpoint, payload) {
    const originalText = btn.textContent;
    btn.textContent = 'Guardando...';
    btn.disabled = true;

    try {
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error del servidor');

        btn.textContent = 'Guardado';
        btn.classList.add('is-saved');
        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            btn.classList.remove('is-saved');
        }, 1200);
    } catch (e) {
        btn.textContent = 'Error';
        btn.classList.add('is-error');
        alert('Error: ' + e.message);
        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            btn.classList.remove('is-error');
        }, 1800);
    }
}
