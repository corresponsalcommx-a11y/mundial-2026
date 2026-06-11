const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;
const BASE_DIR = __dirname;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

function getPartidos() {
    try {
        const data = fs.readFileSync(path.join(BASE_DIR, 'data', 'partidos.json'), 'utf8').replace(/^\uFEFF/, '');
        return JSON.parse(data);
    } catch (e) {
        console.error('Error leyendo partidos.json:', e);
        return [];
    }
}

function savePartidos(partidos) {
    fs.writeFileSync(path.join(BASE_DIR, 'data', 'partidos.json'), JSON.stringify(partidos, null, 2), 'utf8');
}

function getNoticias() {
    try {
        const data = fs.readFileSync(path.join(BASE_DIR, 'data', 'noticias.json'), 'utf8').replace(/^\uFEFF/, '');
        return JSON.parse(data);
    } catch (e) { return []; }
}

function saveNoticias(noticias) {
    fs.writeFileSync(path.join(BASE_DIR, 'data', 'noticias.json'), JSON.stringify(noticias, null, 2), 'utf8');
}

function parseBody(req) {
    return new Promise((resolve) => {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try { resolve(JSON.parse(body)); } catch (e) { resolve({}); }
        });
    });
}

function sendJSON(res, data, status = 200) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify(data));
}

function sendFile(res, filePath, statusCode = 200) {
    const ext = path.extname(filePath).toLowerCase();
    const mimeType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404);
                res.end('404 Not Found');
            } else {
                res.writeHead(500);
                res.end('Server Error');
            }
        } else {
            res.writeHead(statusCode, { 'Content-Type': mimeType, 'Access-Control-Allow-Origin': '*' });
            res.end(content);
        }
    });
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    let pathname = url.pathname;

    // API routes
    if (pathname === '/api/get_partidos.php' && req.method === 'GET') {
        return sendJSON(res, getPartidos());
    }

    if (pathname === '/api/get_noticias.php' && req.method === 'GET') {
        return sendJSON(res, getNoticias());
    }

    if (pathname === '/api/save_partido.php' && req.method === 'POST') {
        const input = await parseBody(req);
        const partidos = getPartidos();
        const maxId = partidos.reduce((m, p) => Math.max(m, p.id || 0), 0);
        const maxMatchNum = partidos.reduce((m, p) => {
            if (!p.match_id) return m;
            const num = parseInt(p.match_id.replace('M', ''));
            return isNaN(num) ? m : Math.max(m, num);
        }, 0);
        partidos.push({
            id: maxId + 1,
            match_id: 'M' + String(maxMatchNum + 1).padStart(3, '0'),
            fecha: input.fecha, hora: input.hora,
            local: input.local, visitante: input.visitante,
            resultado: input.resultado || null, estado: input.estado,
            url: input.url || null
        });
        savePartidos(partidos);
        return sendJSON(res, { success: true, id: maxId + 1, match_id: partidos[partidos.length - 1].match_id }, 201);
    }

    if (pathname === '/api/update_partido.php' && req.method === 'POST') {
        const input = await parseBody(req);
        console.log('RECIBIDO:', input);
        console.log('BUSCANDO:', input.match_id);
        const partidos = getPartidos();
        const idx = partidos.findIndex(p => p.match_id === input.match_id);
        
        if (idx === -1) return sendJSON(res, { error: `ID ${input.match_id} no encontrado` }, 404);
        
        if (input.resultado !== undefined) partidos[idx].resultado = input.resultado;
        if (input.estado !== undefined) partidos[idx].estado = input.estado;
        if (input.url !== undefined) partidos[idx].url = input.url;
        
        savePartidos(partidos);
        return sendJSON(res, { success: true, match_id: partidos[idx].match_id });
    }

    if (pathname === '/api/delete_partido.php' && req.method === 'POST') {
        const input = await parseBody(req);
        let partidos = getPartidos().filter(p => p.id !== input.id);
        savePartidos(partidos);
        return sendJSON(res, { success: true });
    }

    if (pathname === '/api/save_noticia.php' && req.method === 'POST') {
        const input = await parseBody(req);
        const noticias = getNoticias();
        const maxId = noticias.reduce((m, n) => Math.max(m, n.id || 0), 0);
        noticias.push({
            id: maxId + 1, titulo: input.titulo, imagen: input.imagen || null,
            url: input.url, activo: input.activo !== false, orden: input.orden || 0
        });
        saveNoticias(noticias);
        return sendJSON(res, { success: true, id: maxId + 1 }, 201);
    }

    if (pathname === '/api/update_noticia.php' && req.method === 'POST') {
        const input = await parseBody(req);
        const noticias = getNoticias();
        const idx = noticias.findIndex(n => n.id === input.id);
        if (idx === -1) return sendJSON(res, { error: 'No encontrado' }, 404);
        if (input.titulo !== undefined) noticias[idx].titulo = input.titulo;
        if (input.imagen !== undefined) noticias[idx].imagen = input.imagen;
        if (input.url !== undefined) noticias[idx].url = input.url;
        if (input.activo !== undefined) noticias[idx].activo = input.activo;
        if (input.orden !== undefined) noticias[idx].orden = input.orden;
        saveNoticias(noticias);
        return sendJSON(res, { success: true });
    }

    if (pathname === '/api/delete_noticia.php' && req.method === 'POST') {
        const input = await parseBody(req);
        let noticias = getNoticias().filter(n => n.id !== input.id);
        saveNoticias(noticias);
        return sendJSON(res, { success: true });
    }

    // Static files
    if (pathname === '/') pathname = '/index.html';

    let filePath = path.join(BASE_DIR, pathname);

    // If directory, try index.html
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
    }

    // Security: prevent directory traversal
    if (!filePath.startsWith(BASE_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    sendFile(res, filePath);
});

process.on('uncaughtException', (err) => {
    console.error('Error no capturado:', err.message);
});
process.on('unhandledRejection', (err) => {
    console.error('Promesa rechazada:', err.message || err);
});

server.listen(PORT, () => {
    console.log(`\n  Servidor Mundial 2026 corriendo en:`);
    console.log(`  http://localhost:${PORT}`);
    console.log(`  http://localhost:${PORT}/admin/`);
    console.log(`\n  Presiona Ctrl+C para detener\n`);
});
