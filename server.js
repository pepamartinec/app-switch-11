// Minimal static server: no dependencies, no build step.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript' };

http
  .createServer((req, res) => {
    // Keboola's startup check POSTs to /.
    if (req.method === 'POST') return res.writeHead(200).end();
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    const file = path.join(PUBLIC, urlPath === '/' ? 'index.html' : path.normalize(urlPath));
    if (!file.startsWith(PUBLIC)) return res.writeHead(403).end();
    fs.readFile(file, (err, data) => {
      if (err) return res.writeHead(404).end('Not found');
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(data);
    });
  })
  .listen(process.env.PORT || 3000, '127.0.0.1', () => console.log('Static server listening on 3000'));
