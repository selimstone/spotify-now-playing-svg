# Spotify Now Playing SVG 🎵

A customizable Spotify Now Playing card generator built with TypeScript, Preact and Vercel.

Display your currently playing Spotify track directly in your GitHub README, portfolio or any webpage that supports SVG images.

\<p align="center">
&#x20; \<a href="[https://spotify-now-playing-svg-phi.vercel.app/api/live?style=player&theme=dark](https://spotify-now-playing-svg-phi.vercel.app/api/live?style=player\&theme=dark)">
&#x20;   \<img src="[https://spotify-now-playing-svg-phi.vercel.app/api?style=player&theme=dark](https://spotify-now-playing-svg-phi.vercel.app/api?style=player\&theme=dark)" width="460" alt="Spotify Now Playing">
&#x20; \</a>
\</p>

\<p align="center">
&#x20; \<b>4 Card Designs · 2 Themes · Live Updates\</b>
\</p>

---

## ✨ Features

- 🎨 Four independent card designs.
- 🌗 Light and Dark themes.
- 📐 Normal and Compact sizes.
- 🎵 Real-time Spotify currently playing information.
- 🟢 Animated Spotify progress bar.
- 🔄 Automatic refresh every 10 seconds on the live page.
- 🖼️ Album artwork support.
- 📱 Responsive live player page.
- ⚡ Serverless deployment with Vercel.

## 🎨 Card Designs

### 1. Glass Premium

\<img src="[https://spotify-now-playing-svg-phi.vercel.app/api?demo=true&style=glass&theme=dark](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=glass\&theme=dark)" width="460" alt="Glass Premium Dark">

### 2. Spotify Player

\<img src="[https://spotify-now-playing-svg-phi.vercel.app/api?demo=true&style=player&theme=dark](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=player\&theme=dark)" width="460" alt="Spotify Player Dark">

### 3. Neon Glass

\<img src="[https://spotify-now-playing-svg-phi.vercel.app/api?demo=true&style=neon&theme=dark](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=neon\&theme=dark)" width="460" alt="Neon Glass Dark">

### 4. Compact

\<img src="[https://spotify-now-playing-svg-phi.vercel.app/api?demo=true&style=compact&theme=dark](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=compact\&theme=dark)" width="320" alt="Compact Dark">

## 🌗 Themes

Every design supports both Light and Dark themes.

| Design  | Light                                                                                               | Dark                                                                                               |
| ------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Glass   | [Preview](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=glass\&theme=light)   | [Preview](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=glass\&theme=dark)   |
| Player  | [Preview](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=player\&theme=light)  | [Preview](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=player\&theme=dark)  |
| Neon    | [Preview](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=neon\&theme=light)    | [Preview](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=neon\&theme=dark)    |
| Compact | [Preview](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=compact\&theme=light) | [Preview](https://spotify-now-playing-svg-phi.vercel.app/api?demo=true\&style=compact\&theme=dark) |

## 🚀 Live Demo

Open the live player:

- [Glass Premium](https://spotify-now-playing-svg-phi.vercel.app/api/live?style=glass\&theme=dark)
- [Spotify Player](https://spotify-now-playing-svg-phi.vercel.app/api/live?style=player\&theme=dark)
- [Neon Glass](https://spotify-now-playing-svg-phi.vercel.app/api/live?style=neon\&theme=dark)
- [Compact](https://spotify-now-playing-svg-phi.vercel.app/api/live?style=compact\&theme=dark)

The live page refreshes the SVG every 10 seconds to retrieve the latest Spotify playback information.

## 📌 Usage

Add the following snippet to your GitHub README:

```html
<img
  src="https://YOUR-VERCEL-APP.vercel.app/api?style=player&theme=dark"
  width="460"
  alt="Spotify Now Playing"
/>
```

For a live player page with automatic refresh:

```text
https://YOUR-VERCEL-APP.vercel.app/api/live?style=player&theme=dark
```

## ⚙️ Query Parameters

| Parameter | Values                               | Default  | Description         |
| --------- | ------------------------------------ | -------- | ------------------- |
| `style`   | `glass`, `player`, `neon`, `compact` | `glass`  | Card design         |
| `theme`   | `light`, `dark`                      | `light`  | Color theme         |
| `size`    | `normal`, `compact`                  | `normal` | Card dimensions     |
| `demo`    | `true`                               | `false`  | Display sample data |

You can combine parameters:

```text
/api?style=player&theme=dark
/api?style=glass&theme=light
/api?style=neon&theme=dark
/api?style=compact&theme=light
/api?style=player&theme=dark&size=compact
```

## 🛠️ Built With

- TypeScript
- Preact
- SVG and HTML/CSS
- Spotify Web API
- Node.js
- Vercel

## 📋 Prerequisites

Before getting started, you need:

- Node.js
- A Spotify account
- A Spotify Developer application
- A Vercel account

Spotify API access and playback endpoint requirements may change. Check the current [Spotify Developer documentation](https://developer.spotify.com/documentation/web-api) before setting up your application.

## 🔑 Setup

### 1. Fork the repository

Fork this repository to your GitHub account.

### 2. Clone your repository

```bash
git clone https://github.com/YOUR-USERNAME/spotify-now-playing-svg.git
cd spotify-now-playing-svg
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a Spotify application

1. Open the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
2. Create a new application.
3. Copy your Client ID and Client Secret.
4. Configure the required Redirect URI and Spotify permissions.

You will need these environment variables:

```env
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
SPOTIFY_REFRESH_TOKEN=your_refresh_token
```

Use the exact variable names expected by the project's configuration.

**Never commit your `.env.local` file or publish your credentials.**

### 5. Configure environment variables

Create a `.env.local` file in the project root and add your credentials.

### 6. Start locally

```bash
npm start
```

Open:

```text
http://localhost:3000/api?demo=true&style=player&theme=dark
```

Live page:

```text
http://localhost:3000/api/live?style=player&theme=dark
```

## ☁️ Deployment

### Deploy with Vercel

1. Push your forked repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Add the required environment variables in Project Settings → Environment Variables.
4. Deploy your project.

Required variables:

- `SPOTIFY_CLIENT_ID`
- `SPOTIFY_CLIENT_SECRET`
- `SPOTIFY_REFRESH_TOKEN`

After deployment, your API will be available at:

```text
https://YOUR-VERCEL-APP.vercel.app/api
```

### Production deployment with CLI

```bash
npm run deploy
```

## 🏗️ Architecture

The application retrieves Spotify playback information, processes the track data and renders a customizable SVG card.

The live page periodically requests a fresh SVG to display updated playback information.

## 📄 License

This project is licensed under the MIT License.

The original project copyright notice is retained in the LICENSE file.

---

\<p align="center">   Made with ❤️ and Spotify \</p>
