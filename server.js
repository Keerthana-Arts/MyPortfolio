const http = require('http');
const next = require('next');

const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = http.createServer((req, res) => handle(req, res));

  server.listen(3456, '0.0.0.0', () => {
    console.log('Gallery running on http://localhost:3456');
  });

  server.on('error', (e) => console.error('Server error:', e));
  process.on('uncaughtException', (e) => console.error('Uncaught:', e));
  process.on('unhandledRejection', (e) => console.error('Unhandled:', e));
});
