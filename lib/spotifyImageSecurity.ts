const SPOTIFY_IMAGE_HOSTS = new Set([
  'i.scdn.co',
  'mosaic.scdn.co',
  'image-cdn-ak.spotifycdn.com',
  'image-cdn-fa.spotifycdn.com',
]);

export function isAllowedSpotifyImageUrl(rawUrl: string): boolean {
  try {
    const url = new URL(rawUrl);
    return url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !url.port &&
      SPOTIFY_IMAGE_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}
