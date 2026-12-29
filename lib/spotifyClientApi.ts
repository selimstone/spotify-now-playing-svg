import spotifyConfig from './spotifyConfig';
import { isAllowedSpotifyImageUrl } from './spotifyImageSecurity';

interface SpotifyAuthToken {
  access_token: string;
}

interface SpotifyImage {
  url: string;
  height: number;
  width: number;
}

interface SpotifyTrack {
  name: string;
  artists: { name: string }[];
  album: { images: SpotifyImage[] };
  duration_ms: number;
}

interface SpotifyEpisode {
  name: string;
  show: { name: string; publisher: string };
  images: SpotifyImage[];
  duration_ms: number;
}

interface SpotifyCurrentlyPlaying {
  is_playing: boolean;
  currently_playing_type: 'track' | 'episode' | 'ad' | 'unknown';
  progress_ms: number | null;
  item: SpotifyTrack | SpotifyEpisode | null;
}

export interface SpotifyTrackInfo {
  isPlaying: boolean;
  title: string;
  artist: string;
  albumImgUrl?: string;
  progressMs: number;
  durationMs: number;
}

const basic = btoa(
  `${spotifyConfig.CLIENT_ID}:${spotifyConfig.CLIENT_SECRET}`
);

const getAccessToken = async (): Promise<string> => {
  const payload = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: spotifyConfig.REFRESH_TOKEN
  });

  const response = await fetch(spotifyConfig.TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: payload.toString(),
    signal: AbortSignal.timeout(10_000)
  });

  if (!response.ok) {
    throw new Error(`Spotify auth failed: ${response.status}`);
  }

  const data: SpotifyAuthToken = await response.json();

  if (!data.access_token) {
    throw new Error('No access token in Spotify response');
  }

  return data.access_token;
};

export const getNowPlaying =
  async (): Promise<SpotifyCurrentlyPlaying | null> => {
    const accessToken = await getAccessToken();

    const response = await fetch(spotifyConfig.NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      },
      signal: AbortSignal.timeout(10_000)
    });

    if (response.status === 204) {
      return null;
    }

    if (response.status >= 400) {
      console.error(
        `Spotify now-playing failed: ${response.status}`,
        await response.text().catch(() => '')
      );
      return null;
    }

    return response.json();
  };

export const parseTrack = (
  playingNowData: SpotifyCurrentlyPlaying | null
): SpotifyTrackInfo | null => {
  if (!playingNowData?.item) {
    return null;
  }

  const {
    item,
    is_playing: isPlaying,
    currently_playing_type: type,
    progress_ms: progressMs
  } = playingNowData;

  if (type === 'track') {
    const track = item as SpotifyTrack;

    return {
      isPlaying,
      title: track.name,
      artist: track.artists.map(a => a.name).join(', '),
      albumImgUrl: track.album.images[0]?.url,
      progressMs: progressMs ?? 0,
      durationMs: track.duration_ms
    };
  }

  if (type === 'episode') {
    const episode = item as SpotifyEpisode;

    return {
      isPlaying,
      title: episode.name,
      artist: `${episode.show.publisher} (${episode.show.name})`,
      albumImgUrl: episode.images[0]?.url,
      progressMs: progressMs ?? 0,
      durationMs: episode.duration_ms
    };
  }

  return null;
};

const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);
  let binary = '';

  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return btoa(binary);
};

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export const getImgBase64 = async (url: string): Promise<string | null> => {
  try {
    if (!isAllowedSpotifyImageUrl(url)) return null;

    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return null;

    const contentLength = Number(res.headers.get('content-length'));
    if (Number.isFinite(contentLength) && contentLength > MAX_IMAGE_BYTES) {
      await res.body?.cancel();
      return null;
    }

    if (!res.body) return null;

    const reader = res.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        totalBytes += value.byteLength;
        if (totalBytes > MAX_IMAGE_BYTES) {
          await reader.cancel();
          return null;
        }

        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }

    if (totalBytes === 0) return null;

    const imageBytes = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      imageBytes.set(chunk, offset);
      offset += chunk.byteLength;
    }

    return arrayBufferToBase64(imageBytes.buffer);
  } catch {
    return null;
  }
};
