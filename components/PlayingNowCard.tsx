
import { h } from 'preact';

type PlayingNowCardProps = {
  width: number;
  height: number;
  theme?: 'light' | 'dark';
  style?: 'glass' | 'player' | 'neon' | 'compact' | 'wave';
  size?: 'normal' | 'compact';
  track: {
    progressMs?: number;
    durationMs?: number;
    title?: string;
    artist?: string;
    cover?: string;
    isPlaying?: boolean;
  };
};

const PlayingNowCard = ({
  width,
  height,
  theme = 'dark',
  style = 'glass',
  size = 'normal',
  track
}: PlayingNowCardProps) => {
  const dark = theme === 'dark';
  const small = size === 'compact' || style === 'compact';
  const hasTrack = Boolean(track.title);
  const playing = hasTrack && track.isPlaying !== false;

const colors = {
  bg: dark ? '#080d0a' : '#f5f8f5',
  text: dark ? '#ffffff' : '#172019',
  muted: dark ? '#a4aaa6' : '#626d65',
  border: dark
    ? 'rgba(255,255,255,.14)'
    : 'rgba(20,40,25,.14)',
  panel: dark ? '#101713' : '#ffffff'
};

  const coverSize =
  style === 'compact' ? 46 :
  small ? 54 :
  style === 'player' ? 72 : 88;
  const duration = track.durationMs ?? 0;
const progress = Math.min(track.progressMs ?? 0, duration);
const progressPercent = duration > 0
  ? (progress / duration) * 100
  : 0;

const remainingSeconds = duration > progress
  ? (duration - progress) / 1000
  : 1;

const formatTime = (ms: number) => {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <foreignObject width={width} height={height}>
        <style>{`
          * { box-sizing: border-box; }

          .card {
            position: relative;
            width: 100%;
            height: ${height}px;
            display: flex;
            align-items: center;
            gap: ${style === 'compact' ? 9 : small ? 11 : 17}px;
            padding: ${style === 'compact' ? '8px 10px' : small ? '9px 12px' : '14px 17px'};
            overflow: hidden;
            border-radius: ${style === 'compact' ? 13 : small ? 15 : 21}px;
            color: ${colors.text};
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
          }

          .glass {
            background:
              radial-gradient(ellipse at 0% 0%, rgba(30,215,96,.28), transparent 38%),
              radial-gradient(ellipse at 100% 100%, rgba(30,215,96,.12), transparent 42%),
              ${colors.bg};
            border: 1px solid ${dark ? 'rgba(80,255,150,.35)' : 'rgba(20,160,70,.3)'};
            box-shadow: inset 0 0 24px rgba(30,215,96,.05);
          }

          .player {
            background: ${colors.bg};
            border: 1px solid ${colors.border};
          }

          .neon {
            background:
              radial-gradient(ellipse at 0% 100%, rgba(30,215,96,.32), transparent 42%),
              radial-gradient(ellipse at 100% 0%, rgba(30,215,96,.17), transparent 45%),
              ${colors.bg};
            border: 1px solid ${dark ? 'rgba(30,215,96,.75)' : 'rgba(20,160,70,.55)'};
            box-shadow: inset 0 0 25px rgba(30,215,96,.09);
          }

          .compact {
            background:
              radial-gradient(ellipse at 0% 50%, rgba(30,215,96,.22), transparent 48%),
              ${colors.bg};
            border: 1px solid ${dark ? 'rgba(30,215,96,.5)' : 'rgba(20,160,70,.4)'};
          }
          .wave {
  background: ${colors.bg};
  border: 1px solid ${colors.border};
  border-radius: 16px;
  padding: 14px 18px;
  gap: 13px;
}

.wave .spotify-logo {
  width: 38px;
  height: 38px;
}

.wave .divider {
  width: 1px;
  height: 48px;
  background: ${colors.border};
}

.wave .info {
  gap: 7px;
}

.wave .eyebrow {
  font-size: 9px;
  letter-spacing: 1.5px;
}

.wave .wave-track {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.wave .wave-track-info {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
}

.wave .title,
.wave .artist {
  font-size: 12px;
}

.wave .artist {
  font-size: 11px;
}

.wave .right {
  min-width: 76px;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.wave .equalizer {
  height: 23px;
  gap: 3px;
}

.wave .bar {
  width: 3px;
}

.wave .wave-time {
  color: ${colors.muted};
  font-size: 9px;
  white-space: nowrap;
  font-weight: 600;
}
          
.wave .wave-content {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  height: 100%;
  gap: 13px;
}

.wave .old-content {
  display: contents;
}

.wave .spotify-logo {
  display: flex;
  flex-shrink: 0;
}

.wave .divider {
  display: block;
  flex-shrink: 0;
}

.wave .info {
  flex: 1;
  min-width: 0;
}

.wave .right {
  display: flex;
  flex-shrink: 0;
}


          .cover-wrap {
            width: ${coverSize}px;
            height: ${coverSize}px;
            flex-shrink: 0;
            overflow: hidden;
            border-radius: ${style === 'player' ? '50%' : small ? '9px' : '13px'};
            background: #17231b;
            ${style === 'player' ? `border: 3px solid #1ed760;` : ''}
            box-shadow: 0 5px 18px rgba(0,0,0,.28);
          }

          .cover {
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover;
          }

          .placeholder {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #1ed760;
            font-size: ${small ? 25 : 38}px;
          }

          .info {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: ${small ? 5 : 9}px;
          }

          .eyebrow {
            display: flex;
            align-items: center;
            gap: 7px;
            color: #1ed760;
            font-size: ${small ? 8 : 10}px;
            font-weight: 800;
            letter-spacing: ${small ? 1 : 1.4}px;
            white-space: nowrap;
          }

          .dot {
            width: 7px;
            height: 7px;
            flex-shrink: 0;
            border-radius: 50%;
            background: ${playing ? '#1ed760' : '#89918b'};
            box-shadow: ${playing ? '0 0 10px rgba(30,215,96,.8)' : 'none'};
          }

          .track-info {
            display: flex;
            flex-direction: column;
            gap: 5px;
            min-width: 0;
          }

          .title {
            display: block;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            color: ${colors.text};
            font-size: ${small ? 12 : 18}px;
            font-weight: 750;
            letter-spacing: -.4px;
            line-height: 1.2;
          }

          .artist {
            display: block;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            color: ${colors.muted};
            font-size: ${small ? 10 : 14}px;
            line-height: 1.3;
          }

          .right {
            flex-shrink: 0;
            align-self: stretch;
            min-width: ${small ? 35 : 54}px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            padding: 1px 0;
          }

          .spotify-logo {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 39px;
  height: 39px;
  min-width: 39px;
  min-height: 39px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #1ed760;
}

.spotify-logo span {
  position: absolute;
  display: block;
  width: 65%;
  height: 9px;
  border-top: 4px solid #071009;
  border-radius: 50%;
  transform: rotate(9deg);
}

.spotify-logo span:nth-child(1) {
  top: 11px;
}

.spotify-logo span:nth-child(2) {
  top: 17px;
  width: 57%;
}

.spotify-logo span:nth-child(3) {
  top: 23px;
  width: 48%;
}

.compact .spotify-logo {
  width: 25px;
  height: 25px;
  min-width: 25px;
  min-height: 25px;
}

.compact .spotify-logo span {
  border-top-width: 2px;
  height: 5px;
}

.compact .spotify-logo span:nth-child(1) { top: 7px; }
.compact .spotify-logo span:nth-child(2) { top: 11px; }
.compact .spotify-logo span:nth-child(3) { top: 15px; }

          .equalizer {
            height: ${small ? 19 : 30}px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: ${small ? 3 : 5}px;
          }

          .bar {
            width: ${small ? 3 : 5}px;
            border-radius: 5px;
            background: #1ed760;
            animation: equalize .75s ease-in-out infinite alternate;
          }

          .bar:nth-child(1) { height: 35%; animation-delay: .1s; }
          .bar:nth-child(2) { height: 70%; animation-delay: .3s; }
          .bar:nth-child(3) { height: 48%; animation-delay: .5s; }
          .bar:nth-child(4) { height: 95%; animation-delay: .2s; }
          .bar:nth-child(5) { height: 60%; animation-delay: .4s; }

          .paused .bar {
            height: 4px;
            animation: none;
          }

          .divider {
            width: 1px;
            align-self: stretch;
            flex-shrink: 0;
            background: ${colors.border};
          }

          .player .cover-wrap {
            margin-left: 2px;
          }

          .player .info {
            padding-right: 5px;
          }

@keyframes progress-run {
  from { width: var(--progress); }
  to { width: 100%; }
}

          .neon .divider {
            background: rgba(30,215,96,.55);
          }

          .compact .right {
            min-width: 35px;
          }

          .compact .spotify {
            width: 25px;
            height: 25px;
          }

          @keyframes equalize {
            from { transform: scaleY(.35); opacity: .6; }
            to { transform: scaleY(1); opacity: 1; }
          }
            .player .progress-area {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

.progress-track {
  width: 100%;
  height: 4px;
  overflow: hidden;
  border-radius: 10px;
  background: rgba(128,128,128,.25);
}

.progress-fill {
  height: 100%;
  border-radius: 10px;
  background: #1ed760;
  animation: progress-run var(--remaining) linear forwards;
}

.paused .progress-fill {
  animation-play-state: paused;
}

.progress-times {
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 8px;
  font-weight: 600;
}

@keyframes progress-run {
  from { width: var(--progress); }
  to { width: 100%; }
}
        `}</style>

        <div
          className={`card ${style} ${!playing ? 'paused' : ''}`}
          {...{ xmlns: 'http://www.w3.org/1999/xhtml' }}
        >

{style === 'wave' ? (
  <div className="wave-content">
    <div className="spotify-logo">
      <span />
      <span />
      <span />
    </div>

    <div className="divider" />

    <div className="info">
      <div className="eyebrow">
        <span className="dot" />
        {playing ? 'NOW PLAYING' : hasTrack ? 'PAUSED' : 'SPOTIFY STATUS'}
      </div>

      <div className="wave-track">
        <div className="wave-track-info">
          <span className="title">
            {track.title || 'Not playing right now'}
          </span>

          {hasTrack && (
            <span className="artist">
              · {track.artist || 'Unknown artist'}
            </span>
          )}
        </div>
      </div>
    </div>

    <div className="right">
      <div className="equalizer">
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </div>

      {hasTrack && duration > 0 && (
        <span className="wave-time">
          {formatTime(progress)} / {formatTime(duration)}
        </span>
      )}
    </div>
  </div>
) : (
  <div className="old-content">
    <div className="cover-wrap">
      {track.cover ? (
        <img
          className="cover"
          src={`data:image/jpeg;base64,${track.cover}`}
          alt="Album cover"
        />
      ) : (
        <div className="placeholder">♫</div>
      )}
    </div>

    {(style === 'neon' || style === 'player') && (
      <div className="divider" />
    )}

    <div className="info">
      <div className="eyebrow">
        <span className="dot" />
        {playing ? 'NOW PLAYING' : hasTrack ? 'PAUSED' : 'SPOTIFY STATUS'}
      </div>

      {hasTrack ? (
        <div className="track-info">
          <span className="title">{track.title}</span>
          <span className="artist">
            {track.artist || 'Unknown artist'}
          </span>
        </div>
      ) : (
        <span className="artist">Not playing right now</span>
      )}

      {style === 'player' && hasTrack && duration > 0 && (
        <div className="progress-area">
          <div
            className="progress-track"
            style={`--progress: ${progressPercent}%; --remaining: ${remainingSeconds}s;`}
          >
            <div
              className="progress-fill"
              style={`width: ${progressPercent}%;`}
            />
          </div>

          <div className="progress-times">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      )}
    </div>

    <div className="right">
      <div className="spotify-logo">
        <span />
        <span />
        <span />
      </div>

      {playing && (
        <div className="equalizer">
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </div>
      )}
    </div>
  </div>
)}

        </div>
      </foreignObject>
    </svg>
  );
};

export default PlayingNowCard;
