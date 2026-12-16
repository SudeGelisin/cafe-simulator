import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  COUNTER_STATIONS,
  GAME_CONSTANTS,
  MENU_ITEMS,
  MENU_ITEM_LIST,
  TABLES,
} from '../config/cafeConfig';
import { soundEngine } from '../audio/soundEngine';
import { progress } from '../game/progress';
import Scene from './Scene';
import Counter from './Counter';
import Barista from './Barista';
import Customer from './Customer';
import { tod } from '../game/timeOfDay';
import IntroCamera from './models/IntroCamera';
import Fireworks from './models/Fireworks';

const SKIN_TONES = ['#f7d6ba', '#e5b895', '#c98e6b', '#8d5d43', '#fde2cc'];
const HAIR_COLORS = ['#3b2a26', '#6b4731', '#c78c48', '#222228', '#8c4b3b'];
const SHIRT_COLORS = ['#f08a8a', '#7eb5d6', '#95c78f', '#d4a6e3', '#f2c172', '#82c4bc'];
const PANTS_COLORS = ['#3f4859', '#5a5048', '#333b44', '#63536b'];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

let nextCustomerId = 1;

function CafeSimulation({
  gamePhase,
  sessionKey,
  heldItem,
  onSetHeldItem,
  onScoreChange,
  onOrderResult,
  onTimeUpdate,
  onEndShift,
  onPromptHintChange,
}) {
  const baristaPosRef = useRef({ x: 0, z: -2.4 });
  const heldItemRef = useRef(heldItem);
  heldItemRef.current = heldItem;

  const customersRef = useRef([]);
  const [customers, setCustomers] = useState([]);

  const prepRef = useRef(null);
  const [prepState, setPrepState] = useState(null);

  const [activeStationId, setActiveStationId] = useState(null);
  const [highlightedTableId, setHighlightedTableId] = useState(null);
  const activeStationRef = useRef(null);
  const highlightedTableRef = useRef(null);

  const [servedTableItems, setServedTableItems] = useState({});

  const shiftTimeRef = useRef(GAME_CONSTANTS.SHIFT_DURATION_SECONDS);
  const lastReportedSecRef = useRef(GAME_CONSTANTS.SHIFT_DURATION_SECONDS);
  const spawnTimerRef = useRef(0.8);
  const uiSyncTimerRef = useRef(0);
  const prepUiTimerRef = useRef(0);

  // Reset simulation state whenever a new shift starts
  useEffect(() => {
    if (gamePhase === 'playing') {
      customersRef.current = [];
      setCustomers([]);
      prepRef.current = null;
      setPrepState(null);
      activeStationRef.current = null;
      setActiveStationId(null);
      highlightedTableRef.current = null;
      setHighlightedTableId(null);
      setServedTableItems({});
      shiftTimeRef.current = GAME_CONSTANTS.SHIFT_DURATION_SECONDS;
      lastReportedSecRef.current = GAME_CONSTANTS.SHIFT_DURATION_SECONDS;
      progress.startShift();
      spawnTimerRef.current = 0.7; // First guest arrives promptly
      uiSyncTimerRef.current = 0;
      onPromptHintChange('');
    }
  }, [gamePhase, sessionKey, onPromptHintChange]);

  const syncCustomersNow = useCallback(() => {
    setCustomers([...customersRef.current]);
  }, []);

  const spawnCustomer = useCallback(() => {
    const occupiedTableIds = new Set(customersRef.current.map((c) => c.tableId));
    const freeTables = TABLES.filter((t) => !occupiedTableIds.has(t.id));
    if (freeTables.length === 0) return;

    const chosenTable = pickRandom(freeTables);
    const chosenItem = pickRandom(MENU_ITEM_LIST);
    const patience = progress.patienceMultiplier() * randomBetween(
      GAME_CONSTANTS.CUSTOMER_PATIENCE_MIN,
      GAME_CONSTANTS.CUSTOMER_PATIENCE_MAX
    );

    const newCustomer = {
      id: `cust-${nextCustomerId++}`,
      tableId: chosenTable.id,
      orderItemId: chosenItem.id,
      status: 'walking_in',
      waypointIndex: 1, // starts at waypoint 0 (garden gate), walks toward waypoint 1
      position: [...chosenTable.entryWaypoints[0]],
      patienceLeft: patience,
      maxPatience: patience,
      outcome: null,
      skinColor: pickRandom(SKIN_TONES),
      hairColor: pickRandom(HAIR_COLORS),
      shirtColor: pickRandom(SHIRT_COLORS),
      pantsColor: pickRandom(PANTS_COLORS),
    };

    customersRef.current.push(newCustomer);
    soundEngine.playDoorBell();
    syncCustomersNow();
  }, [syncCustomersNow]);

  const handleCustomerAdvance = useCallback(
    (customerId, eventType) => {
      if (eventType !== 'waypoint_reached') return;
      const list = customersRef.current;
      const idx = list.findIndex((c) => c.id === customerId);
      if (idx === -1) return;

      const cust = list[idx];
      const table = TABLES.find((t) => t.id === cust.tableId);
      if (!table) return;

      if (cust.status === 'walking_in') {
        if (cust.waypointIndex < table.entryWaypoints.length - 1) {
          cust.waypointIndex += 1;
        } else {
          cust.status = 'seated';
          syncCustomersNow();
        }
      } else if (cust.status === 'leaving') {
        if (cust.waypointIndex < table.entryWaypoints.length - 1) {
          cust.waypointIndex += 1;
        } else {
          // Customer exited cleanly
          list.splice(idx, 1);
          setServedTableItems((prev) => {
            if (!prev[cust.tableId]) return prev;
            const next = { ...prev };
            delete next[cust.tableId];
            return next;
          });
          syncCustomersNow();
        }
      }
    },
    [syncCustomersNow]
  );

  // Sample proximity every frame and only push React state when nearest target changes
  const handlePositionSample = useCallback(
    (bx, bz) => {
      let bestStation = null;
      let bestStationDist = Infinity;

      for (let i = 0; i < COUNTER_STATIONS.length; i += 1) {
        const st = COUNTER_STATIONS[i];
        const dist = Math.hypot(bx - st.interactPos[0], bz - st.interactPos[2]);
        if (dist <= GAME_CONSTANTS.STATION_INTERACT_RADIUS && dist < bestStationDist) {
          bestStationDist = dist;
          bestStation = st;
        }
      }

      let bestTableId = null;
      let bestTableDist = Infinity;

      if (heldItemRef.current) {
        // Only highlight tables that currently have a seated customer waiting
        const seatedCustomers = customersRef.current.filter((c) => c.status === 'seated');
        for (let i = 0; i < seatedCustomers.length; i += 1) {
          const table = TABLES.find((t) => t.id === seatedCustomers[i].tableId);
          if (!table) continue;
          const dist = Math.hypot(bx - table.position[0], bz - table.position[2]);
          if (dist <= GAME_CONSTANTS.TABLE_INTERACT_RADIUS && dist < bestTableDist) {
            bestTableDist = dist;
            bestTableId = table.id;
          }
        }
      }

      const nextStationId = bestStation ? bestStation.id : null;
      if (
        nextStationId !== activeStationRef.current ||
        bestTableId !== highlightedTableRef.current
      ) {
        activeStationRef.current = nextStationId;
        highlightedTableRef.current = bestTableId;
        setActiveStationId(nextStationId);
        setHighlightedTableId(bestTableId);

        if (bestTableId && heldItemRef.current) {
          const itemLabel = MENU_ITEMS[heldItemRef.current]?.label || '';
          onPromptHintChange(`Press E or Space to serve ${itemLabel}`);
        } else if (bestStation) {
          if (bestStation.type === 'trash') {
            onPromptHintChange(
              heldItemRef.current
                ? 'Press E or Space to discard item'
                : 'Trash Bin (bring unwanted items here)'
            );
          } else if (heldItemRef.current) {
            onPromptHintChange('Hands are full — serve a guest or use the Trash Bin');
          } else {
            onPromptHintChange(`Press E or Space to prepare ${bestStation.label}`);
          }
        } else {
          onPromptHintChange('');
        }
      }
    },
    [onPromptHintChange]
  );

  // Handle E / Space interaction
  const handleInteract = useCallback(() => {
    if (gamePhase !== 'playing') return;
    if (prepRef.current) return; // Already preparing

    const currentHeld = heldItemRef.current;

    // 1) Delivering to a seated customer's table
    if (currentHeld && highlightedTableRef.current) {
      const cust = customersRef.current.find(
        (c) => c.tableId === highlightedTableRef.current && c.status === 'seated'
      );
      if (cust) {
        const isCorrect = cust.orderItemId === currentHeld;
        if (isCorrect) {
          soundEngine.playChime();
          const res = progress.registerServe(cust.patienceLeft / cust.maxPatience, GAME_CONSTANTS.SCORE_CORRECT);
          cust.reward = res;
          onScoreChange(res.points);
          onOrderResult('served');
          cust.outcome = 'happy';
          setServedTableItems((prev) => ({
            ...prev,
            [cust.tableId]: currentHeld,
          }));
        } else {
          soundEngine.playBuzz();
          progress.registerFail();
          onScoreChange(GAME_CONSTANTS.SCORE_PENALTY);
          onOrderResult('failed');
          cust.outcome = 'upset';
        }

        cust.status = 'leaving';
        cust.waypointIndex = 0;
        onSetHeldItem(null);
        highlightedTableRef.current = null;
        setHighlightedTableId(null);
        onPromptHintChange('');
        syncCustomersNow();
        return;
      }
    }

    // 2) Interacting with a counter station or trash bin
    const stId = activeStationRef.current;
    if (!stId) return;
    const station = COUNTER_STATIONS.find((s) => s.id === stId);
    if (!station) return;

    if (station.type === 'trash') {
      if (currentHeld) {
        soundEngine.playTrash();
        onSetHeldItem(null);
        onPromptHintChange('');
      }
      return;
    }

    if (!currentHeld && station.itemId) {
      soundEngine.playPrepStart();
      const nextPrep = {
        stationId: station.id,
        itemId: station.itemId,
        elapsed: 0,
      };
      prepRef.current = nextPrep;
      setPrepState({ ...nextPrep });
    }
  }, [
    gamePhase,
    onOrderResult,
    onPromptHintChange,
    onScoreChange,
    onSetHeldItem,
    syncCustomersNow,
  ]);

  // Main per-frame simulation loop
  useFrame((_, rawDelta) => {
    tod.target = gamePhase === 'playing' ? Math.min(1, 1 - shiftTimeRef.current / GAME_CONSTANTS.SHIFT_DURATION_SECONDS) : gamePhase === 'ended' ? 1 : 0.5;
    if (gamePhase !== 'playing') return;
    const delta = Math.min(rawDelta, 0.05);

    // 1. Shift countdown timer
    shiftTimeRef.current -= delta;
    const ceilSec = Math.max(0, Math.ceil(shiftTimeRef.current));
    if (ceilSec !== lastReportedSecRef.current) {
      lastReportedSecRef.current = ceilSec;
      onTimeUpdate(ceilSec);
    }
    if (shiftTimeRef.current <= 0) {
      onEndShift();
      return;
    }

    // 2. Station preparation timer (~1.5s)
    if (prepRef.current) {
      prepRef.current.elapsed += delta;
      prepUiTimerRef.current += delta;
      if (prepRef.current.elapsed >= GAME_CONSTANTS.PREP_DURATION_SECONDS) {
        const finishedItem = prepRef.current.itemId;
        prepRef.current = null;
        setPrepState(null);
        soundEngine.playPrepComplete();
        onSetHeldItem(finishedItem);
        onPromptHintChange('');
      } else if (prepUiTimerRef.current >= 0.05) {
        prepUiTimerRef.current = 0;
        setPrepState({ ...prepRef.current });
      }
    }

    // 3. Customer spawning
    spawnTimerRef.current -= delta;
    if (spawnTimerRef.current <= 0) {
      if (customersRef.current.length < GAME_CONSTANTS.MAX_ACTIVE_CUSTOMERS) {
        spawnCustomer();
      }
      spawnTimerRef.current = randomBetween(
        GAME_CONSTANTS.SPAWN_INTERVAL_MIN,
        GAME_CONSTANTS.SPAWN_INTERVAL_MAX
      );
    }

    // 4. Patience drain for seated customers
    let needsImmediateSync = false;
    for (let i = 0; i < customersRef.current.length; i += 1) {
      const cust = customersRef.current[i];
      if (cust.status === 'seated') {
        cust.patienceLeft -= delta;
        if (cust.patienceLeft <= 0) {
          cust.patienceLeft = 0;
          cust.status = 'leaving';
          cust.waypointIndex = 0;
          cust.outcome = 'upset';
          soundEngine.playBuzz();
          progress.registerFail();
          onScoreChange(GAME_CONSTANTS.SCORE_PENALTY);
          onOrderResult('failed');
          needsImmediateSync = true;
        }
      }
    }

    uiSyncTimerRef.current += delta;
    if (needsImmediateSync || uiSyncTimerRef.current >= 0.12) {
      uiSyncTimerRef.current = 0;
      if (customersRef.current.some((c) => c.status === 'seated') || needsImmediateSync) {
        syncCustomersNow();
      }
    }
  });

  return (
    <>
      <Scene
        highlightedTableId={highlightedTableId}
        servedTableItems={servedTableItems}
      />

      <Counter
        activeStationId={activeStationId}
        heldItem={heldItem}
        isPreparing={Boolean(prepState)}
        showLabels={gamePhase === 'playing'}
      />

      <Barista
        isPlaying={gamePhase === 'playing'}
        heldItem={heldItem}
        prepState={prepState}
        baristaPosRef={baristaPosRef}
        onInteract={handleInteract}
        onPositionSample={handlePositionSample}
      />

      {customers.map((cust) => (
        <Customer
          key={cust.id}
          customer={cust}
          isServeHighlighted={Boolean(heldItem) && highlightedTableId === cust.tableId}
          onStateAdvance={handleCustomerAdvance}
        />
      ))}
    </>
  );
}

export default function CafeWorld(props) {
  return (
    <Canvas flat shadows
      dpr={[1, 2]}
      camera={{ position: [0, 11.4, 8.8], fov: 44, near: 0.5, far: 80 }}
      className="cafe-canvas"
    >
      <CafeSimulation {...props} />
      {props.gamePhase === 'ended' && <Fireworks />}
      <IntroCamera gamePhase={props.gamePhase} />
    </Canvas>
  );
}
