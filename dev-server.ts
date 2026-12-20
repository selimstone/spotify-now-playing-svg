
import { createServer } from 'node:http';
import handler from './api/index';

const server = createServer((incoming, outgoing) => {
  handler(incoming, outgoing).catch((error) => {
    console.error(error);

    if (!outgoing.headersSent) {
      outgoing.statusCode = 500;
      outgoing.setHeader('Content-Type', 'text/plain');
    }

    outgoing.end('Internal Server Error');
  });
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Spotify SVG hazır: http://localhost:3000');
});
