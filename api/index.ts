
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


export default async function handler(
  request: IncomingMessage,
  response: ServerResponse
): Promise<void> {
  const url = new URL(request.url ?? '/', 'http://localhost:3000');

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

    renderSvg(response, theme, style, size, {}, 60);
  }
}
