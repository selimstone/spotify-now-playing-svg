# Spotify Now Playing SVG

<p align="center">
  <strong>Beautiful Spotify Now Playing cards for your GitHub profile and website.</strong>
  <br />
  Display your currently playing music with 12 customizable SVG designs.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Preact-673AB8?style=for-the-badge&logo=preact&logoColor=white" alt="Preact" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License" />
</p>

---

## Preview

<p align="center">
  <a href="https://spotify-now-playing-svg-phi.vercel.app/api/live?style=player&theme=dark">
    <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=player&theme=dark" alt="Spotify Now Playing Preview" />
  </a>
</p>

<p align="center">
  <a href="https://spotify-now-playing-svg-phi.vercel.app/api/live?style=player&theme=dark">View Live Player</a>
</p>

## Features

- 12 unique card designs
- Light and dark themes
- Currently playing track information
- Album artwork and artist details
- Automatic live updates every 10 seconds
- SVG cards for GitHub profiles
- Live player integration for websites
- Customizable styles and sizes
- Demo mode
- Personal Vercel deployment

---

## Design Gallery

Explore all 12 designs using live SVG previews.

All previews use demo data. No Spotify account connection is required to view them.

<table>
  <tr>
    <td align="center" width="50%">
      <strong>1. Glass Premium</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=glass&theme=dark&demo=true" width="100%" alt="Glass Premium" /><br />
      <code>style=glass</code>
    </td>
    <td align="center" width="50%">
      <strong>2. Spotify Player</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=player&theme=dark&demo=true" width="100%" alt="Spotify Player" /><br />
      <code>style=player</code>
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>3. Neon Glass</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=neon&theme=dark&demo=true" width="100%" alt="Neon Glass" /><br />
      <code>style=neon</code>
    </td>
    <td align="center">
      <strong>4. Compact</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=compact&theme=dark&demo=true" width="100%" alt="Compact" /><br />
      <code>style=compact</code>
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>5. Music Wave</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=wave&theme=dark&demo=true" width="100%" alt="Music Wave" /><br />
      <code>style=wave</code>
    </td>
    <td align="center">
      <strong>6. Minimal</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=minimal&theme=dark&demo=true" width="100%" alt="Minimal" /><br />
      <code>style=minimal</code>
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>7. Aurora</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=aurora&theme=dark&demo=true" width="100%" alt="Aurora" /><br />
      <code>style=aurora</code>
    </td>
    <td align="center">
      <strong>8. Artwork</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=artwork&theme=dark&demo=true" width="100%" alt="Artwork" /><br />
      <code>style=artwork</code>
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>9. Cassette</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=cassette&theme=dark&demo=true" width="100%" alt="Cassette" /><br />
      <code>style=cassette</code>
    </td>
    <td align="center">
      <strong>10. Monochrome</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=monochrome&theme=dark&demo=true" width="100%" alt="Monochrome" /><br />
      <code>style=monochrome</code>
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>11. Luxury</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=luxury&theme=dark&demo=true" width="100%" alt="Luxury" /><br />
      <code>style=luxury</code>
    </td>
    <td align="center">
      <strong>12. Pixel</strong><br />
      <img src="https://spotify-now-playing-svg-phi.vercel.app/api?style=pixel&theme=dark&demo=true" width="100%" alt="Pixel" /><br />
      <code>style=pixel</code>
    </td>
  </tr>
</table>

---

## Usage

There are two ways to integrate Spotify Now Playing into your projects.

### 1. GitHub Profile README (SVG)

GitHub README files do not support iframe embedding. Use the SVG endpoint instead.

Add this snippet to your GitHub profile README:

```html
<p align="center">
  <a href="https://spotify-now-playing-svg-phi.vercel.app/api/live?style=player&theme=dark">
    <img
      src="https://spotify-now-playing-svg-phi.vercel.app/api?style=player&theme=dark"
      alt="Spotify Now Playing"
    />
  </a>
</p>
```

### 2. Websites and Portfolios (Live Player)

For websites and portfolios, use the `/api/live` endpoint inside an iframe.

**Important:** The `/api/live` endpoint returns an HTML player page, not a raw SVG image. Do not use it directly as an image source. Embed it using an iframe.

#### HTML

```html
<iframe
  src="https://spotify-now-playing-svg-phi.vercel.app/api/live?style=player&theme=dark"
  title="Spotify Now Playing"
  width="460"
  height="120"
  style="border: none; display: block;"
></iframe>
```

#### React / Next.js

```tsx
<div className="spotify-widget">
  <iframe
    src="https://spotify-now-playing-svg-phi.vercel.app/api/live?style=player&theme=dark"
    title="Spotify Now Playing"
    width="460"
    height="120"
    style={{
      border: "none",
      display: "block",
    }}
  />
</div>
```

The live player automatically refreshes the displayed track every 10 seconds.

---

## API Endpoints

| Endpoint | Purpose |
|---|---|
| `/api` | Returns an SVG card |
| `/api/live` | Returns an HTML live player for iframe embedding |
| `/api?demo=true` | Returns an SVG preview with demo data |

### URL Parameters

| Parameter | Options |
|---|---|
| `style` | `glass`, `player`, `neon`, `compact`, `wave`, `minimal`, `aurora`, `artwork`, `cassette`, `monochrome`, `luxury`, `pixel` |
| `theme` | `light`, `dark` |
| `size` | `normal`, `compact` |
| `demo` | `true` |

### Examples

**SVG cards:**

```text
/api?style=aurora&theme=dark
/api?style=player&theme=light
/api?style=compact&theme=dark
/api?style=player&theme=dark&demo=true
```

**Live player:**

```text
/api/live?style=player&theme=dark
/api/live?style=glass&theme=light
```

---

## Installation

### Requirements

- Node.js
- npm
- Spotify Developer account
- Vercel account (for deployment)

### 1. Clone the repository

```bash
git clone https://github.com/selimstone/spotify-now-playing-svg.git
cd spotify-now-playing-svg
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Spotify API

Create an application in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).

Obtain your Client ID, Client Secret and a Refresh Token with the `user-read-currently-playing` permission.

Create a `.env.local` file in the project root:

```env
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
SPOTIFY_REFRESH_TOKEN=your_refresh_token
```

**Never share your credentials or commit `.env.local` to GitHub.**

### 4. Start the development server

```bash
npm start
```

Open:

```text
http://localhost:3000/api?style=player&theme=dark
```

---

## Deploy to Vercel

1. Fork this repository.
2. Import your fork into [Vercel](https://vercel.com).
3. Open Project Settings → Environment Variables.
4. Add the three Spotify environment variables.
5. Deploy your project.

After deployment, replace the example URL with your own Vercel deployment URL when integrating the player.

---

## Tech Stack

- TypeScript
- Preact
- SVG
- Spotify Web API
- Node.js
- Vercel

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

Original copyright notice:

Copyright (c) 2021 Alexandre Marques