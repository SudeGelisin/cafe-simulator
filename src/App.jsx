import React, { useCallback, useState } from 'react';
import { GAME_CONSTANTS } from './config/cafeConfig';
import { soundEngine } from './audio/soundEngine';
import CafeWorld from './components/CafeWorld';
import HUD, { CreditsModal } from './components/HUD';

export default function App() {
  const [gamePhase, setGamePhase] = useState('start'); // 'start' | 'playing' | 'ended'
  const [sessionKey, setSessionKey] = useState(0);
  const [score, setScore] = useState(0);
  const [scoreFeedback, setScoreFeedback] = useState(null);
  const [timeLeft, setTimeLeft] = useState(GAME_CONSTANTS.SHIFT_DURATION_SECONDS);
  const [heldItem, setHeldItem] = useState(null);
  const [ordersServed, setOrdersServed] = useState(0);
  const [ordersFailed, setOrdersFailed] = useState(0);
  const [activePromptHint, setActivePromptHint] = useState('');
  const [muted, setMuted] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);

  const handleStartShift = useCallback(() => {
    soundEngine.unlock();
    setScore(0);
    setScoreFeedback(null);
    setTimeLeft(GAME_CONSTANTS.SHIFT_DURATION_SECONDS);
    setHeldItem(null);
    setOrdersServed(0);
    setOrdersFailed(0);
    setActivePromptHint('');
    setSessionKey((k) => k + 1);
    setGamePhase('playing');
  }, []);

  const handleEndShift = useCallback(() => {
    setGamePhase('ended');
  }, []);

  const handleScoreChange = useCallback((delta) => {
    setScore((prev) => prev + delta);
    setScoreFeedback({ delta, key: Date.now() + Math.random() });
  }, []);

  const handleOrderResult = useCallback((result) => {
    if (result === 'served') {
      setOrdersServed((prev) => prev + 1);
    } else {
      setOrdersFailed((prev) => prev + 1);
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  return (
    <main className="app-shell">
      <CafeWorld
        gamePhase={gamePhase}
        sessionKey={sessionKey}
        heldItem={heldItem}
        onSetHeldItem={setHeldItem}
        onScoreChange={handleScoreChange}
        onOrderResult={handleOrderResult}
        onTimeUpdate={setTimeLeft}
        onEndShift={handleEndShift}
        onPromptHintChange={setActivePromptHint}
      />

      <HUD
        gamePhase={gamePhase}
        score={score}
        scoreFeedback={scoreFeedback}
        timeLeft={timeLeft}
        heldItem={heldItem}
        ordersServed={ordersServed}
        ordersFailed={ordersFailed}
        activePromptHint={activePromptHint}
        muted={muted}
        onToggleMute={handleToggleMute}
        onStartShift={handleStartShift}
        onOpenCredits={() => setCreditsOpen(true)}
      />

      <CreditsModal isOpen={creditsOpen} onClose={() => setCreditsOpen(false)} />
    </main>
  );
}
