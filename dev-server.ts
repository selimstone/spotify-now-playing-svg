
import { createServer } from 'node:http';
import handler from './api/index';

const server = createServer(async (incoming, outgoing) => {
  try {
    const request = new Request(
      new URL(incoming.url ?? '/', 'http://localhost:3000'),
      { method: incoming.method ?? 'GET' }
    );

    const response = await handler(request);
    const body = Buffer.from(await response.arrayBuffer());

    outgoing.writeHead(
      response.status,
      Object.fromEntries(response.headers)
    );

    outgoing.end(body);
  } catch (error) {
    console.error(error);
    outgoing.writeHead(500, {
      'Content-Type': 'text/plain'
    });
    outgoing.end('Internal Server Error');
  }
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Spotify SVG hazır: http://localhost:3000');
});
