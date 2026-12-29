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
    assert.equal(isAllowedSpotifyImageUrl('http://i.scdn.co/image/test'), false);
  });
});
