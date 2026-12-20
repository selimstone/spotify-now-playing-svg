
const getEnvVar = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

const spotifyConfig = {
  get CLIENT_ID() {
    return getEnvVar('SPOTIFY_CLIENT_ID');
  },
  get CLIENT_SECRET() {
    return getEnvVar('SPOTIFY_CLIENT_SECRET');
  },
  get REFRESH_TOKEN() {
    return getEnvVar('SPOTIFY_REFRESH_TOKEN');
  },
  TOKEN_ENDPOINT: 'https://accounts.spotify.com/api/token',
  NOW_PLAYING_ENDPOINT:
    'https://api.spotify.com/v1/me/player/currently-playing?additional_types=track,episode'
} as const;

export default spotifyConfig;
