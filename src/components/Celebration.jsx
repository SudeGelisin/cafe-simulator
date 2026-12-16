import React, { useEffect, useMemo, useState } from 'react';

const KEY = 'bean-bloom-highscore-v1';
const STAR_THRESHOLDS = [500, 1200, 2200]; // 1, 2, 3 yildiz icin puan
const COLORS = ['#ff3d81', '#ffd400', '#00c2ff', '#7cff4d', '#ff8a1f', '#a259ff', '#ffffff'];

function Confetti({ n }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 2.5,
        dur: 2.8 + Math.random() * 2.2,
        size: 7 + Math.random() * 7,
        color: COLORS[i % COLORS.length],
        drift: (Math.random() - 0.5) * 180,
      })),
    [n]
  );
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.45,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

export function EndCelebration({ score }) {
  const [info] = useState(() => {
    let best = 0;
    try {
      best = Number(localStorage.getItem(KEY)) || 0;
    } catch (e) {
      /* ignore */
    }
    return { best, record: score > best && score > 0 };
  });

  useEffect(() => {
    if (info.record) {
      try {
        localStorage.setItem(KEY, String(score));
      } catch (e) {
        /* ignore */
      }
    }
  }, [info, score]);

  const stars = STAR_THRESHOLDS.filter((t) => score >= t).length;

  return (
    <div className="celebrate">
      {(stars > 0 || info.record) && <Confetti n={stars >= 2 || info.record ? 90 : 45} />}
      <div className="celebrate__stars">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`celebrate__star ${i < stars ? 'celebrate__star--on' : ''}`}
            style={i < stars ? { animationDelay: `${0.3 + i * 0.35}s` } : undefined}
          >
            ★
          </span>
        ))}
      </div>
      {info.record && <div className="celebrate__record">🏆 NEW RECORD!</div>}
      <div className="celebrate__best">Best score: {Math.max(info.best, score)}</div>
    </div>
  );
}