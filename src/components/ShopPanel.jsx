import React from 'react';
import { UPGRADES, progress, useProgress } from '../game/progress';

export function ComboPill() {
  const p = useProgress();
  return (
    <div className={`hud-pill hud-pill--combo ${p.mult > 1 ? 'hud-pill--combo-hot' : ''}`}>
      <span className="hud-pill__label">COMBO</span>
      <span className="hud-pill__value">
        {p.mult > 1 ? '🔥 ' : ''}x{p.mult}
      </span>
    </div>
  );
}

export function ShopPanel() {
  const p = useProgress();
  return (
    <div className="shop">
      <div className="shop__stats">
        <div className="shop__stat">
          <span>Tips this shift</span>
          <b>${p.tips}</b>
        </div>
        <div className="shop__stat">
          <span>Coins earned</span>
          <b>{p.earned}</b>
        </div>
        <div className="shop__stat">
          <span>Best combo</span>
          <b>x{p.bestMult}</b>
        </div>
        <div className="shop__stat shop__stat--coins">
          <span>Your coins</span>
          <b>🪙 {p.coins}</b>
        </div>
      </div>
      <h3 className="shop__title">Upgrade Shop</h3>
      <div className="shop__grid">
        {UPGRADES.map((u) => {
          const lvl = p.levels[u.id] || 0;
          const maxed = lvl >= u.max;
          const cost = maxed ? null : u.costs[lvl];
          const can = !maxed && p.coins >= cost;
          return (
            <div key={u.id} className="shop__card">
              <div className="shop__icon">{u.icon}</div>
              <div className="shop__name">{u.name}</div>
              <div className="shop__desc">{u.desc}</div>
              <div className="shop__lvl">
                Level {lvl} / {u.max}
              </div>
              <button
                type="button"
                className="shop__buy"
                disabled={!can}
                onClick={() => progress.buy(u.id)}
              >
                {maxed ? 'MAX' : `Buy 🪙 ${cost}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}