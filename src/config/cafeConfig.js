// Central configuration for Sunny Lilac Café:
// menu items, counter stations, table layouts, customer waypoints, and collision boxes.

export const GAME_CONSTANTS = {
  SHIFT_DURATION_SECONDS: 180, // 3-minute shift
  PREP_DURATION_SECONDS: 1.5, // ~1.5s preparation timer at stations
  SCORE_CORRECT: 100,
  SCORE_PENALTY: -50,
  BARISTA_SPEED: 5.5,
  BARISTA_RADIUS: 0.36,
  STATION_INTERACT_RADIUS: 1.65,
  TABLE_INTERACT_RADIUS: 1.9,
  CUSTOMER_SPEED: 2.35,
  CUSTOMER_PATIENCE_MIN: 28,
  CUSTOMER_PATIENCE_MAX: 38,
  SPAWN_INTERVAL_MIN: 3.5,
  SPAWN_INTERVAL_MAX: 6.2,
  MAX_ACTIVE_CUSTOMERS: 6,
};

export const MENU_ITEMS = {
  espresso: {
    id: 'espresso',
    label: 'Espresso',
    category: 'coffee',
    color: '#4a2c1d',
    accentColor: '#d9a066',
    badgeBg: '#5c3a28',
    shortLabel: 'ESP',
  },
  americano: {
    id: 'americano',
    label: 'Americano',
    category: 'coffee',
    color: '#6b4226',
    accentColor: '#f5efe6',
    badgeBg: '#7a4b2c',
    shortLabel: 'AMR',
  },
  latte: {
    id: 'latte',
    label: 'Latte',
    category: 'coffee',
    color: '#d9b38c',
    accentColor: '#fffaf3',
    badgeBg: '#b8885c',
    shortLabel: 'LAT',
  },
  iced_mocha: {
    id: 'iced_mocha',
    label: 'Iced Mocha',
    category: 'coffee',
    color: '#8b5a3c',
    accentColor: '#cfe9f7',
    badgeBg: '#6d4c41',
    shortLabel: 'IMC',
  },
  croissant: {
    id: 'croissant',
    label: 'Croissant',
    category: 'dessert',
    color: '#e6a94e',
    accentColor: '#b8732a',
    badgeBg: '#c9822b',
    shortLabel: 'CRO',
  },
  cheesecake: {
    id: 'cheesecake',
    label: 'Cheesecake',
    category: 'dessert',
    color: '#fff1c9',
    accentColor: '#d94f6d',
    badgeBg: '#c94a6a',
    shortLabel: 'CHK',
  },
  brownie: {
    id: 'brownie',
    label: 'Brownie',
    category: 'dessert',
    color: '#4b2a1b',
    accentColor: '#9c6848',
    badgeBg: '#4e2c1e',
    shortLabel: 'BRW',
  },
};

export const MENU_ITEM_LIST = Object.values(MENU_ITEMS);

// Separate Coffee Bar Corner (left, X: -8.45..-1.75) and Dessert Showcase (right, X: 1.8..6.65).
// Stations are spaced 1.65 units apart along X for unambiguous selection.
export const COUNTER_STATIONS = [
  {
    id: 'espresso',
    type: 'coffee',
    itemId: 'espresso',
    label: 'Espresso',
    position: [-7.4, 0, -5.2],
    interactPos: [-7.4, 0, -4.15],
  },
  {
    id: 'americano',
    type: 'coffee',
    itemId: 'americano',
    label: 'Americano',
    position: [-5.75, 0, -5.2],
    interactPos: [-5.75, 0, -4.15],
  },
  {
    id: 'latte',
    type: 'coffee',
    itemId: 'latte',
    label: 'Latte',
    position: [-4.1, 0, -5.2],
    interactPos: [-4.1, 0, -4.15],
  },
  {
    id: 'iced_mocha',
    type: 'coffee',
    itemId: 'iced_mocha',
    label: 'Iced Mocha',
    position: [-2.45, 0, -5.2],
    interactPos: [-2.45, 0, -4.15],
  },
  {
    id: 'croissant',
    type: 'dessert',
    itemId: 'croissant',
    label: 'Croissant',
    position: [2.5, 0, -5.2],
    interactPos: [2.5, 0, -4.15],
  },
  {
    id: 'cheesecake',
    type: 'dessert',
    itemId: 'cheesecake',
    label: 'Cheesecake',
    position: [4.15, 0, -5.2],
    interactPos: [4.15, 0, -4.15],
  },
  {
    id: 'brownie',
    type: 'dessert',
    itemId: 'brownie',
    label: 'Brownie',
    position: [5.8, 0, -5.2],
    interactPos: [5.8, 0, -4.15],
  },
  {
    id: 'trash',
    type: 'trash',
    itemId: null,
    label: 'Trash Bin',
    position: [7.9, 0, -5.0],
    interactPos: [7.9, 0, -4.15],
  },
];

// Doorway is at X = 0, Z = 3.0. Garden gate is at X = 0, Z = 12.0.
// Every table defines clean waypoints from the parking lot entrance so customers never clip props.
export const TABLES = [
  // 3 Indoor Café Tables
  {
    id: 'in-1',
    area: 'indoor',
    label: 'Indoor Table 1',
    position: [-6.2, 0, -1.5],
    seatPos: [-5.35, 0, -1.5],
    seatRotationY: -Math.PI / 2,
    entryWaypoints: [
      [0, 14.5],
      [0, -0.25],
      [-4.6, -0.25],
      [-4.6, -1.5],
      [-5.35, -1.5],
    ],
  },
  {
    id: 'in-2',
    area: 'indoor',
    label: 'Indoor Table 2',
    position: [-6.2, 0, 1.0],
    seatPos: [-5.35, 0, 1.0],
    seatRotationY: -Math.PI / 2,
    entryWaypoints: [
      [0, 14.5],
      [0, -0.25],
      [-4.6, -0.25],
      [-4.6, 1.0],
      [-5.35, 1.0],
    ],
  },
  {
    id: 'in-3',
    area: 'indoor',
    label: 'Indoor Table 3',
    position: [-2.9, 0, -1.5],
    seatPos: [-2.05, 0, -1.5],
    seatRotationY: -Math.PI / 2,
    entryWaypoints: [
      [0, 14.5],
      [0, -1.5],
      [-1.4, -1.5],
      [-2.05, -1.5],
    ],
  },
  {
    id: 'in-4',
    area: 'indoor',
    label: 'Indoor Table 4',
    position: [2.8, 0, 1.0],
    seatPos: [1.95, 0, 1.0],
    seatRotationY: Math.PI / 2,
    entryWaypoints: [
      [0, 14.5],
      [0, 1.0],
      [1.4, 1.0],
      [1.95, 1.0],
    ],
  },

  // 2 Study Area Desks (right indoor wing)
  {
    id: 'study-1',
    area: 'study',
    label: 'Study Desk 1',
    position: [6.8, 0, -1.4],
    seatPos: [5.95, 0, -1.4],
    seatRotationY: Math.PI / 2,
    entryWaypoints: [
      [0, 14.5],
      [0, -0.25],
      [4.9, -0.25],
      [4.9, -1.4],
      [5.95, -1.4],
    ],
  },
  {
    id: 'study-2',
    area: 'study',
    label: 'Study Desk 2',
    position: [6.8, 0, 1.1],
    seatPos: [5.95, 0, 1.1],
    seatRotationY: Math.PI / 2,
    entryWaypoints: [
      [0, 14.5],
      [0, -0.25],
      [4.9, -0.25],
      [4.9, 1.1],
      [5.95, 1.1],
    ],
  },

  // 3 Outdoor Garden Tables with Umbrellas
  {
    id: 'out-1',
    area: 'garden',
    label: 'Garden Table 1',
    position: [-5.0, 0, 5.8],
    seatPos: [-4.15, 0, 5.8],
    seatRotationY: -Math.PI / 2,
    umbrellaColor: '#b997d6',
    entryWaypoints: [
      [0, 14.5],
      [0, 3.6],
      [0, 5.8],
      [-3.4, 5.8],
      [-4.15, 5.8],
    ],
  },
  {
    id: 'out-2',
    area: 'garden',
    label: 'Garden Table 2',
    position: [-5.0, 0, 9.2],
    seatPos: [-4.15, 0, 9.2],
    seatRotationY: -Math.PI / 2,
    umbrellaColor: '#55ad5d',
    entryWaypoints: [
      [0, 14.5],
      [0, 3.6],
      [0, 9.2],
      [-3.4, 9.2],
      [-4.15, 9.2],
    ],
  },
  {
    id: 'out-3',
    area: 'garden',
    label: 'Garden Table 3',
    position: [5.0, 0, 7.5],
    seatPos: [4.15, 0, 7.5],
    seatRotationY: Math.PI / 2,
    umbrellaColor: '#f2b880',
    entryWaypoints: [
      [0, 14.5],
      [0, 3.6],
      [0, 7.5],
      [3.4, 7.5],
      [4.15, 7.5],
    ],
  },
];

// Axis-aligned bounding boxes (XZ plane) for barista collision detection across indoor café,
// study area, flowery garden, mini pool deck, children's playground, and parking lot.
export const WORLD_BOUNDS = {
  minX: -36,
  maxX: 36,
  minZ: -32,
  maxZ: 34,
};

export const COLLIDERS = [
  // Cafe Perimeter Walls (X: -9.5..9.5, Z: -7.2..3.0)
  { id: 'wall-back', minX: -9.8, maxX: 9.8, minZ: -7.45, maxZ: -6.95 },
  { id: 'wall-left', minX: -9.8, maxX: -9.25, minZ: -7.4, maxZ: 3.25 },
  { id: 'wall-right', minX: 9.25, maxX: 9.8, minZ: -7.4, maxZ: 3.25 },
  { id: 'wall-front-left', minX: -9.8, maxX: -1.65, minZ: 2.75, maxZ: 3.25 },
  { id: 'wall-front-right', minX: 1.65, maxX: 9.8, minZ: 2.75, maxZ: 3.25 },

  // Separate Coffee Bar Corner (L-shaped)
  { id: 'coffee-bar-main', minX: -8.65, maxX: -1.7, minZ: -5.9, maxZ: -4.5 },
  { id: 'coffee-bar-side', minX: -8.95, maxX: -7.35, minZ: -6.95, maxZ: -5.5 },

  // Separate Dessert Showcase Section + Trash Bin
  { id: 'dessert-counter', minX: 1.75, maxX: 6.75, minZ: -5.9, maxZ: -4.5 },
  { id: 'trash-bin', minX: 7.45, maxX: 8.35, minZ: -5.45, maxZ: -4.55 },

  // Center decorative plant between the two corners
  { id: 'plant-center-back', minX: -0.5, maxX: 0.5, minZ: -6.8, maxZ: -5.8 },

  // Indoor Café Tables + Chairs footprints
  { id: 'table-in-1', minX: -7.3, maxX: -5.1, minZ: -2.05, maxZ: -0.95 },
  { id: 'table-in-2', minX: -7.3, maxX: -5.1, minZ: 0.45, maxZ: 1.55 },
  { id: 'table-in-3', minX: -4.0, maxX: -1.8, minZ: -2.05, maxZ: -0.95 },
  { id: 'table-in-4', minX: 1.7, maxX: 3.9, minZ: 0.45, maxZ: 1.55 },

  // Study Area Desks & Bookshelf
  { id: 'study-desk-1', minX: 5.55, maxX: 7.75, minZ: -2.0, maxZ: -0.8 },
  { id: 'study-desk-2', minX: 5.55, maxX: 7.75, minZ: 0.5, maxZ: 1.7 },
  { id: 'study-bookshelf', minX: 8.55, maxX: 9.35, minZ: -1.6, maxZ: 1.6 },

  // Indoor Corner Plants
  { id: 'plant-in-left-front', minX: -9.05, maxX: -8.15, minZ: 1.75, maxZ: 2.65 },
  { id: 'plant-in-right-back', minX: 8.2, maxX: 9.1, minZ: -6.8, maxZ: -5.9 },

  // Garden Fencing (with central front gate X: -1.65..1.65, left pool gate Z: 5.4..9.0, right playground gate Z: 5.4..9.0)
  { id: 'fence-front-left', minX: -17.5, maxX: -1.65, minZ: 11.8, maxZ: 12.2 },
  { id: 'fence-front-right', minX: 1.65, maxX: 17.5, minZ: 11.8, maxZ: 12.2 },

  // Garden Tables + Chairs
  { id: 'table-out-1', minX: -6.1, maxX: -3.9, minZ: 5.25, maxZ: 6.35 },
  { id: 'table-out-2', minX: -6.1, maxX: -3.9, minZ: 8.65, maxZ: 9.75 },
  { id: 'table-out-3', minX: 3.9, maxX: 6.1, minZ: 6.95, maxZ: 8.05 },

  // Flowery Garden Raised Flower Beds
  { id: 'flowerbed-front-left', minX: -7.8, maxX: -4.2, minZ: 3.3, maxZ: 4.15 },
  { id: 'flowerbed-front-right', minX: 4.2, maxX: 7.8, minZ: 3.3, maxZ: 4.15 },
  { id: 'flowerbed-gate-left', minX: -7.8, maxX: -4.2, minZ: 10.95, maxZ: 11.75 },
  { id: 'flowerbed-gate-right', minX: 4.2, maxX: 7.8, minZ: 10.95, maxZ: 11.75 },

  // Mini Pool Area (left wing X: -16.5..-9.5)
  { id: 'pool-lounger-1', minX: -16.2, maxX: -15.4, minZ: 4.6, maxZ: 6.6 },
  { id: 'pool-lounger-2', minX: -16.2, maxX: -15.4, minZ: 8.0, maxZ: 10.0 },

  // Children's Playground Area (right wing X: 9.5..16.5)
  { id: 'playground-slide', minX: 13.3, maxX: 15.6, minZ: 4.0, maxZ: 6.0 },
  { id: 'playground-swings', minX: 12.8, maxX: 15.4, minZ: 8.3, maxZ: 10.3 },
  { id: 'playground-seesaw', minX: 10.8, maxX: 12.7, minZ: 9.7, maxZ: 10.9 },
  { id: 'playground-bench', minX: 10.4, maxX: 12.2, minZ: 3.7, maxZ: 4.7 },

  // Parking Lot Vehicles & Streetlamps (Z: 12.5..17.6)
  { id: 'lamp-left', minX: -3.55, maxX: -2.85, minZ: 12.45, maxZ: 13.15 },
  { id: 'lamp-right', minX: 2.85, maxX: 3.55, minZ: 12.45, maxZ: 13.15 },
  { id: 'car-lilac', minX: -14.3, maxX: -12.1, minZ: 14.2, maxZ: 17.5 },
  { id: 'car-cream', minX: -6.9, maxX: -4.7, minZ: 14.2, maxZ: 17.5 },
  { id: 'car-mint', minX: 4.9, maxX: 7.1, minZ: 14.1, maxZ: 17.6 },
  { id: 'car-sky', minX: 12.1, maxX: 14.3, minZ: 14.2, maxZ: 17.5 },

  // Park meydani (playground'un dogusu) + genisletilmis bahce
  { id: 'park-fountain', minX: 19.0, maxX: 21.0, minZ: 4.8, maxZ: 6.8 },
  { id: 'waffle-truck', minX: 23.2, maxX: 25.8, minZ: 7.7, maxZ: 11.5 },
  { id: 'park-bench-1', minX: 19.2, maxX: 20.8, minZ: 2.7, maxZ: 3.4 },
  { id: 'park-bench-2', minX: 17.2, maxX: 18.8, minZ: 8.3, maxZ: 9.0 },
  { id: 'park-tree-1', minX: 29.0, maxX: 30.0, minZ: 2.5, maxZ: 3.5 },
  { id: 'park-tree-2', minX: 29.0, maxX: 30.0, minZ: 7.5, maxZ: 8.5 },
  { id: 'park-tree-3', minX: 29.0, maxX: 30.0, minZ: 11.5, maxZ: 12.5 },
  { id: 'park-tree-4', minX: 25.5, maxX: 26.5, minZ: 2.0, maxZ: 3.0 },
  { id: 'flowerbed-far-left', minX: -14.8, maxX: -11.2, minZ: 10.95, maxZ: 11.75 },
  { id: 'flowerbed-far-right', minX: 11.2, maxX: 14.8, minZ: 10.95, maxZ: 11.75 },
  // Cevre: cali citleri ve agaclar
  { id: 'hedge-back', minX: -16.2, maxX: 16.2, minZ: -11.6, maxZ: -10.4 },
  { id: 'hedge-left', minX: -16.1, maxX: -14.9, minZ: -10.4, maxZ: 2.0 },
  { id: 'hedge-right', minX: 14.9, maxX: 16.1, minZ: -10.4, maxZ: 2.0 },
  { id: 'scenery-tree-1', minX: -30.5, maxX: -29.5, minZ: -14.5, maxZ: -13.5 },
  { id: 'scenery-tree-2', minX: -24.5, maxX: -23.5, minZ: -17.5, maxZ: -16.5 },
  { id: 'scenery-tree-3', minX: -12.5, maxX: -11.5, minZ: -15.5, maxZ: -14.5 },
  { id: 'scenery-tree-4', minX: -0.5, maxX: 0.5, minZ: -17.5, maxZ: -16.5 },
  { id: 'scenery-tree-5', minX: 13.5, maxX: 14.5, minZ: -15.5, maxZ: -14.5 },
  { id: 'scenery-tree-6', minX: 23.5, maxX: 24.5, minZ: -14.5, maxZ: -13.5 },
  { id: 'scenery-tree-7', minX: 31.5, maxX: 32.5, minZ: -8.5, maxZ: -7.5 },
  { id: 'scenery-tree-8', minX: -31.5, maxX: -30.5, minZ: -4.5, maxZ: -3.5 },
  { id: 'scenery-tree-9', minX: -32.5, maxX: -31.5, minZ: 13.5, maxZ: 14.5 },
  { id: 'scenery-tree-10', minX: -28.5, maxX: -27.5, minZ: 29.5, maxZ: 30.5 },
  { id: 'scenery-tree-11', minX: 29.5, maxX: 30.5, minZ: 29.5, maxZ: 30.5 },
  { id: 'scenery-tree-12', minX: 33.5, maxX: 34.5, minZ: 15.5, maxZ: 16.5 },

  // Sosyal masalar
  { id: 'amb-table-1', minX: -9.05, maxX: -6.75, minZ: 6.75, maxZ: 8.05 },
  { id: 'amb-table-2', minX: 6.75, maxX: 9.05, minZ: 8.95, maxZ: 10.25 },

  // Mimari ekler: arka kanat, kemerler, sera, golet, pergola
  { id: 'ext-back-wing', minX: -0.9, maxX: 8.35, minZ: -10.4, maxZ: -7.1 },
  { id: 'ext-arch-wall-left', minX: -7.75, maxX: -5.05, minZ: -3.1, maxZ: -2.9 },
  { id: 'ext-arch-wall-right', minX: 5.05, maxX: 7.75, minZ: -3.1, maxZ: -2.9 },
  { id: 'ext-greenhouse', minX: 10.05, maxX: 14.35, minZ: -9.15, maxZ: -5.65 },
  { id: 'ext-pond', minX: 10.05, maxX: 14.35, minZ: -4.45, maxZ: -0.75 },
  { id: 'ext-pillar-1', minX: -8.08, maxX: -7.72, minZ: -3.15, maxZ: -2.85 },
  { id: 'ext-pillar-2', minX: -5.08, maxX: -4.72, minZ: -3.15, maxZ: -2.85 },
  { id: 'ext-pillar-3', minX: -2.08, maxX: -1.72, minZ: -3.15, maxZ: -2.85 },
  { id: 'ext-pillar-4', minX: 1.72, maxX: 2.08, minZ: -3.15, maxZ: -2.85 },
  { id: 'ext-pillar-5', minX: 4.72, maxX: 5.08, minZ: -3.15, maxZ: -2.85 },
  { id: 'ext-pillar-6', minX: 7.72, maxX: 8.08, minZ: -3.15, maxZ: -2.85 },
  { id: 'ext-pergola-post-1', minX: -1.9, maxX: -1.6, minZ: 4.45, maxZ: 4.75 },
  { id: 'ext-pergola-post-2', minX: 1.6, maxX: 1.9, minZ: 4.45, maxZ: 4.75 },
  { id: 'ext-pergola-post-3', minX: -1.9, maxX: -1.6, minZ: 6.5, maxZ: 6.8 },
  { id: 'ext-pergola-post-4', minX: 1.6, maxX: 1.9, minZ: 6.5, maxZ: 6.8 },
  { id: 'ext-pergola-post-5', minX: -1.9, maxX: -1.6, minZ: 8.2, maxZ: 8.5 },
  { id: 'ext-pergola-post-6', minX: 1.6, maxX: 1.9, minZ: 8.2, maxZ: 8.5 },
  { id: 'ext-pergola-post-7', minX: -1.9, maxX: -1.6, minZ: 9.95, maxZ: 10.25 },
  { id: 'ext-pergola-post-8', minX: 1.6, maxX: 1.9, minZ: 9.95, maxZ: 10.25 },
];
