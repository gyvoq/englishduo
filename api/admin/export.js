// TEMPORÁRIO: exporta o conteúdo descriptografado (só para o admin logado).
// APAGUE este arquivo depois de baixar tudo.
import { gunzipSync } from 'node:zlib';
import blob from '../../lib/content-data.js';
import { decrypt, readPdf } from '../../lib/content.js';
import { isAdmin } from '../../lib/session.js';
import { wrap, send } from '../../lib/http.js';

export default wrap(async (req, res) => {
  if (req.method !== 'GET') return send(res, 405, { error: 'Método inválido.' });
  if (!isAdmin(req)) return send(res, 401, { error: 'Entre em /admin primeiro.' });

  const pdf = String((req.query && req.query.pdf) || '');
  if (pdf) {
    const buf = readPdf(pdf);
    if (!buf) return send(res, 404, { error: 'PDF não encontrado.' });
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Disposition', 'attachment; filename="' + pdf + '.pdf"');
    return res.end(buf);
  }

  const raw = gunzipSync(decrypt(Buffer.from(blob, 'base64')));
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Disposition', 'attachment; filename="content.json"');
  res.end(raw);
});
