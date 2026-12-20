
import type { IncomingMessage, ServerResponse } from 'node:http';
import PlayingNowCard from '../components/PlayingNowCard';
import render from 'preact-render-to-string';

type Theme = 'light' | 'dark';
type CardStyle =
  | 'glass' | 'player' | 'neon' | 'compact' | 'wave'
  | 'minimal' | 'aurora' | 'artwork' | 'cassette'
  | 'monochrome' | 'luxury' | 'pixel' | 'text';
type CardSize = 'normal' | 'compact';

type TrackData = {
  title?: string;
  artist?: string;
  cover?: string;
  isPlaying?: boolean;
  progressMs?: number;
  durationMs?: number;
};


function renderSvg(
  response: ServerResponse,
  theme: Theme,
  style: CardStyle,
  size: CardSize,
  track: TrackData,
  cacheSeconds = 1
) {
  const compact = size === 'compact' || style === 'compact';
  const width = compact ? 320 : 460;

  const height =
    style === 'text' && !compact ? 64 :
    style === 'wave' ? 90 :
    compact ? 82 : 120;

  const svg = render(
    PlayingNowCard({
      width,
      height,
      theme,
      style,
      size,
      track
    })
  );

  response.statusCode = 200;
  response.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  response.setHeader(
    'Cache-Control',
    `s-maxage=${cacheSeconds}, stale-while-revalidate`
  );
  response.end(svg);
}

function renderJson(
  response: ServerResponse,
  data: {
    isPlaying: boolean;
    title: string | null;
    artist: string | null;
  }
) {
  response.statusCode = 200;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify(data));
}


export default async function handler(
  request: IncomingMessage,
  response: ServerResponse
): Promise<void> {
  const url = new URL(request.url ?? '/', 'http://localhost:3000');
if (request.method === 'OPTIONS') {
  response.statusCode = 204;
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  response.end();
  return;
}

const jsonMode = url.searchParams.get('format') === 'json';
  const theme: Theme =
    url.searchParams.get('theme') === 'dark' ? 'dark' : 'light';

  const requestedStyle = url.searchParams.get('style');

const validStyles = [
  'player', 'neon', 'compact', 'wave',
  'minimal', 'aurora', 'artwork', 'cassette',
  'monochrome', 'luxury', 'pixel', 'text'
];

const style = validStyles.includes(requestedStyle ?? '')
  ? requestedStyle as CardStyle
  : 'glass';

  const size: CardSize =
    url.searchParams.get('size') === 'compact'
      ? 'compact'
      : 'normal';

  const demo = url.searchParams.get('demo') === 'true';
if (demo && jsonMode) {
  renderJson(response, {
    isPlaying: true,
    title: 'Blinding Lights',
    artist: 'The Weeknd'
  });
  return;
}
  if (demo) {
    renderSvg(
      response,
      theme,
      style,
      size,
      {
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        isPlaying: true,
        progressMs: 83000,
        durationMs: 213000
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
    if (jsonMode) {
  renderJson(response, {
    isPlaying: Boolean(track?.title && track.isPlaying),
    title: track?.title ?? null,
    artist: track?.artist ?? null
  });
  return;
}
    if (!track?.title || !track.isPlaying) {
  renderSvg(response, theme, style, size, {
    title: 'Not playing right now',
    isPlaying: false
  });
  return;
}
        const cover =
      style !== 'text' && track?.albumImgUrl
        ? await getImgBase64(track.albumImgUrl)
        : null;

    renderSvg(response, theme, style, size, {
      title: track?.title,
      artist: track?.artist,
      cover: cover ?? undefined,
      isPlaying: track?.isPlaying,
      progressMs: track?.progressMs,
      durationMs: track?.durationMs
    });

  } catch (error) {
    console.error('Error generating now-playing SVG:', error);

    if (jsonMode) {
      renderJson(response, {
        isPlaying: false,
        title: null,
        artist: null
      });
      return;
    }

    renderSvg(response, theme, style, size, {}, 60);
  }
}