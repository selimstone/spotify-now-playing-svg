
import { h } from 'preact';

type PlayingNowCardProps = {
  width: number;
  height: number;
  theme?: 'light' | 'dark';
  track: {
    title?: string;
    artist?: string;
    cover?: string;
    isPlaying?: boolean;
  };
};

const themes = {
  dark: {
    bg: '#101116',
    text: '#ffffff',
    sub: '#a5a7b2',
    border: 'rgba(255,255,255,0.13)',
    glow: 'rgba(105,125,255,0.18)',
    panel: 'rgba(255,255,255,0.055)'
  },
  light: {
    bg: '#f3f4f8',
    text: '#171923',
    sub: '#747887',
    border: 'rgba(30,35,55,0.12)',
    glow: 'rgba(130,110,255,0.13)',
    panel: 'rgba(255,255,255,0.72)'
  }
};

const PlayingNowCard = ({
  width,
  height,
  theme = 'dark',
  track
}: PlayingNowCardProps) => {
  const c = themes[theme];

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
          * {
            box-sizing: border-box;
          }

          .card {
            position: relative;
            width: 100%;
            height: ${height}px;
            overflow: hidden;
            display: flex;
            align-items: center;
            padding: 18px;
            gap: 17px;
            border-radius: 20px;
            color: ${c.text};
            background:
              radial-gradient(ellipse at 90% 5%, ${c.glow}, transparent 45%),
              linear-gradient(135deg, ${c.bg}, ${theme === 'dark' ? '#191b27' : '#ffffff'});
            border: 1px solid ${c.border};
            box-shadow: 0 12px 35px rgba(0,0,0,0.16);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
          }

          .card::before {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 20px;
            background: linear-gradient(
              115deg,
              rgba(255,255,255,0.10),
              transparent 35%,
              transparent 70%,
              rgba(155,135,255,0.10)
            );
            pointer-events: none;
          }

          .cover {
            position: relative;
            z-index: 1;
            width: 78px;
            height: 78px;
            flex-shrink: 0;
            border-radius: 13px;
            object-fit: cover;
            box-shadow: 0 7px 20px rgba(0,0,0,0.28);
          }

          .placeholder {
            position: relative;
            z-index: 1;
            width: 78px;
            height: 78px;
            flex-shrink: 0;
            border-radius: 13px;
            background: linear-gradient(135deg, #282b3c, #11131b);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .info {
            position: relative;
            z-index: 1;
            min-width: 0;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 7px;
          }

          .eyebrow {
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 2px;
            color: #a58cff;
            text-transform: uppercase;
          }

          .title {
            font-size: 17px;
            font-weight: 700;
            line-height: 1.25;
            color: ${c.text};
          }

          .artist {
            font-size: 12px;
            font-weight: 500;
            color: ${c.sub};
          }

          .truncate {
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
          }

          .right {
            position: relative;
            z-index: 1;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            justify-content: space-between;
            align-self: stretch;
            padding: 2px 1px;
            flex-shrink: 0;
          }

          .spotify {
            width: 29px;
            height: 29px;
          }

          .status {
            display: flex;
            align-items: center;
            gap: 7px;
            color: ${c.sub};
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 1px;
            text-transform: uppercase;
          }

          .dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #1ed760;
            box-shadow: 0 0 10px rgba(30,215,96,0.8);
          }

          .paused .dot {
            background: #999ba5;
            box-shadow: none;
          }

          .equalizer {
            display: flex;
            align-items: center;
            gap: 3px;
            height: 17px;
          }

          .bar {
            width: 3px;
            border-radius: 4px;
            background: #1ed760;
            animation: pulse 0.8s ease-in-out infinite alternate;
          }

          .bar:nth-child(1) { height: 6px; animation-delay: 0s; }
          .bar:nth-child(2) { height: 13px; animation-delay: .2s; }
          .bar:nth-child(3) { height: 9px; animation-delay: .4s; }
          .bar:nth-child(4) { height: 16px; animation-delay: .1s; }
          .bar:nth-child(5) { height: 7px; animation-delay: .3s; }

          .paused .bar {
            animation-play-state: paused;
            height: 4px;
          }

          @keyframes pulse {
            from { transform: scaleY(.45); opacity: .65; }
            to { transform: scaleY(1); opacity: 1; }
          }

          .empty {
            color: ${c.sub};
            font-size: 13px;
            font-weight: 500;
          }
        `}</style>

        <div
          className="card"
          {...{ xmlns: 'http://www.w3.org/1999/xhtml' }}
        >
          {track.cover ? (
            <img
              className="cover"
              src={`data:image/jpeg;base64,${track.cover}`}
            />
          ) : (
            <div className="placeholder">
              <svg width="34" height="34" viewBox="0 0 168 168">
                <path
                  fill="#1ed760"
                  d="M83.996.277C37.747.277.253 37.77.253 84.019c0 46.251 37.494 83.741 83.743 83.741 46.254 0 83.744-37.49 83.744-83.741 0-46.246-37.49-83.738-83.745-83.738zm38.404 120.78a5.217 5.217 0 01-7.18 1.73c-19.662-12.01-44.414-14.73-73.564-8.07a5.222 5.222 0 01-6.249-3.93 5.213 5.213 0 013.926-6.25c31.9-7.291 59.263-4.15 81.337 9.34a5.217 5.217 0 011.73 7.18zm10.25-22.805c-1.89 3.075-5.91 4.045-8.98 2.155-22.51-13.839-56.823-17.846-83.448-9.764a6.538 6.538 0 01-3.794-12.493c30.413-9.228 68.222-4.758 94.072 11.127a6.538 6.538 0 012.15 8.976zm.88-23.744c-26.99-16.031-71.52-17.505-97.289-9.684a7.835 7.835 0 01-4.547-14.99c29.581-8.98 78.756-7.245 109.83 11.202a7.823 7.823 0 01-7.994 13.472z"
                />
              </svg>
            </div>
          )}

          <div className="info">
            <span className="eyebrow">NOW PLAYING</span>

            {track.title ? (
<div>
  <span className="title truncate">{track.title}</span>
  <span className="artist truncate">{track.artist}</span>
</div>
            ) : (
              <span className="empty">Not playing right now</span>
            )}
          </div>

          <div className={`right ${track.isPlaying === false ? 'paused' : ''}`}>
            <svg className="spotify" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="11" fill="#1ed760" />
              <path
                d="M5.2 9.1c4.8-1.4 10.4-.9 14.1 1.3M6.1 12.1c4-1.1 8.5-.6 11.7 1.2M7 15c3.1-.8 6.5-.4 9 .9"
                stroke="#101116"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <div className="status">
              {track.title && (
                <div className="equalizer">
                  <span className="bar" />
                  <span className="bar" />
                  <span className="bar" />
                  <span className="bar" />
                  <span className="bar" />
                </div>
              )}
              <span className="dot" />
              {track.isPlaying === false ? 'Paused' : 'Live'}
            </div>
          </div>
        </div>
      </foreignObject>
    </svg>
  );
};

export default PlayingNowCard;
