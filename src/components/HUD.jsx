import React from 'react';
import { EndCelebration } from './Celebration';
import { ComboPill, ShopPanel } from './ShopPanel';
import { MENU_ITEMS, MENU_ITEM_LIST } from '../config/cafeConfig';
import cafeHeroImg from '../../resimler/cafe-hero.jpg';
import coffeeMenuImg from '../../resimler/coffee-menu.jpg';
import dessertMenuImg from '../../resimler/dessert-menu.jpg';

const COFFEE_ITEMS = MENU_ITEM_LIST.filter((item) => item.category === 'coffee');
const DESSERT_ITEMS = MENU_ITEM_LIST.filter((item) => item.category === 'dessert');

const MENU_GUIDE_SECTIONS = [
  {
    id: 'coffee',
    title: 'Coffee Bar Corner',
    description: 'Brew hot & iced drinks (~1.5s) at the coffee bar.',
    image: coffeeMenuImg,
    imageAlt: 'Coffee menu selection: Espresso, Americano, Latte, and Iced Mocha',
    items: COFFEE_ITEMS,
  },
  {
    id: 'dessert',
    title: 'Dessert Showcase',
    description: 'Plate sweet pastries (~1.5s) at the dessert counter.',
    image: dessertMenuImg,
    imageAlt: 'Dessert menu selection: Croissant, Cheesecake, and Brownie',
    items: DESSERT_ITEMS,
  },
];

function formatClock(totalSeconds) {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function CreditsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="credits-title">
      <div className="modal-card">
        <div className="modal-card__header">
          <h2 id="credits-title">How It Was Built &amp; Credits</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <div className="modal-card__body">
          <p className="modal-intro">
            <strong>Sunny Lilac Café</strong> runs 100% client-side in your browser with zero external
            servers or external media downloads required.
          </p>

          <h3>Architecture &amp; Techniques</h3>
          <ul className="credits-list">
            <li>
              <strong>Modular 3D Scene:</strong> All architecture, counters, garden umbrellas, props,
              and characters are constructed using clean low-poly Three.js geometries wrapped in
              modular components ready for future <code>.glb</code> model replacement.
            </li>
            <li>
              <strong>Procedural Sound Engine:</strong> Positive chimes, brew pops, trash whooshes,
              doorbells, and alert buzzes are synthesized in real time using the browser&apos;s Web
              Audio API.
            </li>
            <li>
              <strong>Smooth Collision &amp; AI:</strong> Axis-separated circle-vs-AABB sliding
              collision keeps barista movement responsive around counters and tables, while
              waypoint pathfinding guides customers inside and into the garden.
            </li>
          </ul>

          <h3>Open-Source Libraries &amp; Licenses</h3>
          <ul className="credits-list">
            <li>
              <strong>React &amp; React DOM</strong> — MIT License (Meta Platforms, Inc.)
            </li>
            <li>
              <strong>Three.js</strong> — MIT License (Three.js Authors)
            </li>
            <li>
              <strong>@react-three/fiber</strong> — MIT License (Poimandres)
            </li>
            <li>
              <strong>@react-three/drei</strong> — MIT License (Poimandres)
            </li>
            <li>
              <strong>Vite</strong> — MIT License (Evan You &amp; Vite Contributors)
            </li>
            <li>
              <strong>3D Assets &amp; Audio</strong> — Original procedural geometries and Web Audio
              synthesis created for Sunny Lilac Café (CC0 / MIT-compatible).
            </li>
          </ul>
        </div>

        <div className="modal-card__footer">
          <button type="button" className="btn btn--primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HUD({
  gamePhase,
  score,
  scoreFeedback,
  timeLeft,
  heldItem,
  ordersServed,
  ordersFailed,
  activePromptHint,
  muted,
  onToggleMute,
  onStartShift,
  onOpenCredits,
}) {
  const heldInfo = heldItem ? MENU_ITEMS[heldItem] : null;
  const isLowTime = timeLeft <= 20 && gamePhase === 'playing';

  return (
    <div className="hud-layer">
      {/* Top HUD Bar visible during gameplay */}
      {gamePhase === 'playing' && (
        <header className="top-hud">
          {/* Score Card */}
          <div className="hud-pill hud-pill--score">
            <span className="hud-pill__label">SCORE</span>
            <div className="hud-pill__value-wrap">
              <span className="hud-pill__value">{score}</span>
              {scoreFeedback && (
                <span
                  key={scoreFeedback.key}
                  className={`score-delta ${
                    scoreFeedback.delta > 0 ? 'score-delta--pos' : 'score-delta--neg'
                  }`}
                >
                  {scoreFeedback.delta > 0 ? `+${scoreFeedback.delta}` : scoreFeedback.delta}
                </span>
              )}
            </div>
          </div>

          {/* Shift Timer */}
          <div className={`hud-pill hud-pill--timer ${isLowTime ? 'hud-pill--urgent' : ''}`}>
            <span className="hud-pill__label">SHIFT TIME</span>
            <span className="hud-pill__value">{formatClock(timeLeft)}</span>
          </div>

          {/* Held Item Indicator */}
          <div className="hud-pill hud-pill--held">
            <span className="hud-pill__label">IN HANDS</span>
            {heldInfo ? (
              <div className="held-badge">
                <span
                  className="held-badge__dot"
                  style={{ backgroundColor: heldInfo.badgeBg }}
                />
                <span className="held-badge__name">{heldInfo.label}</span>
              </div>
            ) : (
              <span className="held-empty">Empty Hands</span>
            )}
          </div>

          <ComboPill />
          {/* Quick Utility Buttons */}
          <div className="hud-actions">
            <button
              type="button"
              className="hud-btn"
              onClick={onToggleMute}
              title={muted ? 'Unmute Sound' : 'Mute Sound'}
            >
              {muted ? 'Sound: Off' : 'Sound: On'}
            </button>
            <button type="button" className="hud-btn" onClick={onOpenCredits}>
              Credits
            </button>
          </div>
        </header>
      )}

      {/* Subtle Bottom Contextual Hint */}
      {gamePhase === 'playing' && (
        <div className="bottom-hint">
          {activePromptHint ? (
            <span className="bottom-hint__active">{activePromptHint}</span>
          ) : (
            <span>Move: WASD / Arrow Keys · Interact &amp; Serve: E or Space</span>
          )}
        </div>
      )}

      {/* Start Screen Overlay */}
      {gamePhase === 'start' && (
        <div className="screen-overlay screen-overlay--start">
          <div className="menu-card menu-card--start">
            <div className="start-hero-layout">
              <div className="start-hero-media">
                <img
                  src={cafeHeroImg}
                  alt="Sunny Lilac Café featuring the sunlit interior, coffee bar, and outdoor garden"
                  className="start-hero-media__img"
                />
                <span className="start-hero-media__tag">Indoor &amp; Garden Café</span>
              </div>

              <div className="start-hero-copy">
                <div className="menu-card__badge">3D Barista Simulation</div>
                <h1 className="menu-card__title">Sunny Lilac Café</h1>
                <p className="menu-card__subtitle">
                  Brew fresh coffee, plate sweet pastries, and keep indoor, study, and garden
                  guests smiling!
                </p>

                <div className="menu-card__actions">
                  <button type="button" className="btn btn--primary btn--large" onClick={onStartShift}>
                    Start Shift
                  </button>
                  <button type="button" className="btn btn--secondary" onClick={onOpenCredits}>
                    How It Was Built &amp; Credits
                  </button>
                </div>
              </div>
            </div>

            <div className="how-to-play">
              <h2>How to Play</h2>
              <div className="how-to-grid how-to-grid--two-col">
                <div className="how-to-item">
                  <span className="key-cap">WASD / Arrows</span>
                  <span>Walk through the indoor café, study area, and outdoor garden.</span>
                </div>
                <div className="how-to-item">
                  <span className="key-cap">E or Space</span>
                  <span>
                    Prepare items (~1.5s), discard in the Trash Bin, and serve seated guests.
                  </span>
                </div>
                <div className="how-to-item">
                  <span className="key-cap score-cap-pos">+100 pts</span>
                  <span>Deliver the exact requested order before patience runs out.</span>
                </div>
                <div className="how-to-item">
                  <span className="key-cap score-cap-neg">-50 pts</span>
                  <span>Wrong item served or a customer&apos;s patience bar expires.</span>
                </div>
              </div>

              <div className="menu-guide">
                <h3 className="menu-guide__heading">Menu Guide</h3>
                <div className="menu-guide-grid">
                  {MENU_GUIDE_SECTIONS.map((section) => (
                    <div key={section.id} className="menu-guide-card">
                      <img
                        src={section.image}
                        alt={section.imageAlt}
                        className="menu-guide-card__img"
                      />
                      <div className="menu-guide-card__body">
                        <div className="menu-guide-card__title">{section.title}</div>
                        <p className="menu-guide-card__desc">{section.description}</p>
                        <div className="menu-guide-chips">
                          {section.items.map((item) => (
                            <span key={item.id} className="menu-chip">
                              <span
                                className="menu-chip__dot"
                                style={{ backgroundColor: item.badgeBg }}
                              />
                              {item.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* End Screen Overlay */}
      {gamePhase === 'ended' && (
        <div className="screen-overlay">
          <div className="menu-card">
            <div className="menu-card__badge">Shift Complete!</div>
            <h1 className="menu-card__title">Closing Time at Sunny Lilac</h1>
            <EndCelebration score={score} />
            <p className="menu-card__subtitle">
              Here is how your café shift went today:
            </p>

            <div className="summary-grid">
              <div className="summary-stat summary-stat--highlight">
                <span className="summary-stat__label">Final Score</span>
                <span className="summary-stat__value">{score}</span>
              </div>
              <div className="summary-stat">
                <span className="summary-stat__label">Orders Served</span>
                <span className="summary-stat__value summary-stat__value--good">
                  {ordersServed}
                </span>
              </div>
              <div className="summary-stat">
                <span className="summary-stat__label">Missed / Failed</span>
                <span className="summary-stat__value summary-stat__value--bad">
                  {ordersFailed}
                </span>
              </div>
            </div>
            <ShopPanel />

            <div className="menu-card__actions">
              <button type="button" className="btn btn--primary btn--large" onClick={onStartShift}>
                Play Again
              </button>
              <button type="button" className="btn btn--secondary" onClick={onOpenCredits}>
                How It Was Built &amp; Credits
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
