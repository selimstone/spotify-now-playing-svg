
import type { IncomingMessage, ServerResponse } from 'node:http';
import PlayingNowCard from '../components/PlayingNowCard';
import render from 'preact-render-to-string';

function renderSvg(
  response: ServerResponse,
  theme: 'light' | 'dark',
  track: {
    title?: string;
    artist?: string;
    cover?: string;
    isPlaying?: boolean;
  },
  cacheSeconds = 1
) {
  const svg = render(
    PlayingNowCard({ width: 460, height: 120, theme, track })
  );

  response.statusCode = 200;
  response.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  response.setHeader(
    'Cache-Control',
    `s-maxage=${cacheSeconds}, stale-while-revalidate`
  );
  response.end(svg);
}

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse
): Promise<void> {
  const url = new URL(request.url ?? '/', 'http://localhost:3000');

  const theme =
    url.searchParams.get('theme') === 'dark' ? 'dark' : 'light';

  const demo = url.searchParams.get('demo') === 'true';

  if (demo) {
    renderSvg(
      response,
      theme,
      {
        title: 'Bohemian Rhapsody',
        artist: 'Queen',
        isPlaying: true
      },
      3600
    );
    return;
  }

  try {
    const {
      getNowPlaying,
      parseTrack,
      getImgBase64
    } = await import('../lib/spotifyClientApi');

    const playingNowData = await getNowPlaying();
    const track = parseTrack(playingNowData);

    const cover = track?.albumImgUrl
      ? await getImgBase64(track.albumImgUrl)
      : null;

    renderSvg(response, theme, {
      title: track?.title,
      artist: track?.artist,
      cover: cover ?? undefined,
      isPlaying: track?.isPlaying
    });
  } catch (error) {
    console.error('Error generating now-playing SVG:', error);

    renderSvg(response, theme, {}, 60);
  }
}
