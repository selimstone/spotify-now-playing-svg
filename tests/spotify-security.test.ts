import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { isAllowedSpotifyImageUrl } from '../lib/spotifyImageSecurity';

describe('isAllowedSpotifyImageUrl', () => {
  it('accepts HTTPS Spotify CDN images', () => {
    assert.equal(
      isAllowedSpotifyImageUrl('https://i.scdn.co/image/ab67616d0000b273'),
      true
    );
  });

  it('rejects credentials, custom ports and untrusted hosts', () => {
    assert.equal(
      isAllowedSpotifyImageUrl('https://user:pass@i.scdn.co/image/test'),
      false
    );
    assert.equal(
      isAllowedSpotifyImageUrl('https://i.scdn.co:8443/image/test'),
      false
    );
    assert.equal(
      isAllowedSpotifyImageUrl('https://example.com/image/test'),
      false
    );
  });

  it('rejects non-HTTPS URLs', () => {
    assert.equal(
      isAllowedSpotifyImageUrl('http://i.scdn.co/image/test'),
      false
    );
  });

  it('cancels image downloads as soon as the byte limit is exceeded', async () => {
    const originalFetch = globalThis.fetch;
    const configKeys = [
      'SPOTIFY_CLIENT_ID',
      'SPOTIFY_CLIENT_SECRET',
      'SPOTIFY_REFRESH_TOKEN'
    ] as const;
    const originalConfig = configKeys.map(key => process.env[key]);
    let canceled = false;
    process.env.SPOTIFY_CLIENT_ID = 'test-client-id';
    process.env.SPOTIFY_CLIENT_SECRET = 'test-client-secret';
    process.env.SPOTIFY_REFRESH_TOKEN = 'test-refresh-token';
    globalThis.fetch = async () =>
      new Response(
        new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(new Uint8Array(2 * 1024 * 1024));
            controller.enqueue(new Uint8Array(1));
          },
          cancel() {
            canceled = true;
          }
        }),
        { status: 200 }
      );

    try {
      const { getImgBase64 } = await import('../lib/spotifyClientApi');
      assert.equal(await getImgBase64('https://i.scdn.co/image/test'), null);
      assert.equal(canceled, true);
    } finally {
      globalThis.fetch = originalFetch;
      configKeys.forEach((key, index) => {
        const value = originalConfig[index];
        if (value === undefined) {
          delete process.env[key];
        } else {
          process.env[key] = value;
        }
      });
    }
  });
});
