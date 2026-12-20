
import type { IncomingMessage, ServerResponse } from 'node:http';
type CardStyle =
  | 'glass'
  | 'player'
  | 'neon'
  | 'compact'
  | 'wave'
  | 'minimal'
  | 'aurora'
  | 'artwork'
  | 'cassette'
  | 'monochrome'
  | 'luxury'
  | 'pixel';
export default async function handler(
  request: IncomingMessage,
  response: ServerResponse
): Promise<void> {
  const url = new URL(request.url ?? '/', 'http://localhost:3000');

  const theme =
    url.searchParams.get('theme') === 'dark' ? 'dark' : 'light';

  const requestedStyle = url.searchParams.get('style');
  const validStyles = [
  'player', 'neon', 'compact', 'wave',
  'minimal', 'aurora', 'artwork', 'cassette',
  'monochrome', 'luxury', 'pixel'
];

const style = validStyles.includes(requestedStyle ?? '')
  ? requestedStyle as CardStyle
  : 'glass';

  const size =
    url.searchParams.get('size') === 'compact' ? 'compact' : 'normal';

  const imageUrl =
    `/api?style=${style}&theme=${theme}&size=${size}`;

  response.statusCode = 200;
  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');

  response.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Spotify Live Player</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${theme === 'dark' ? '#111827' : '#f3f4f6'};
    }

    img {
      display: block;
      width: min(460px, 95vw);
      height: auto;
    }
  </style>
</head>
<body>
  <img id="player" src="${imageUrl}" alt="Spotify Now Playing">

  <script>
    const player = document.getElementById('player');
    const imageUrl = ${JSON.stringify(imageUrl)};

    setInterval(() => {
      player.src = imageUrl + '&_=' + Date.now();
    }, 10000);
  </script>
</body>
</html>`);
}
