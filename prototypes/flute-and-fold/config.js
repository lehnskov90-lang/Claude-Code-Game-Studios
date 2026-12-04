// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is building and balancing a whole corrugated box plant, from paper reels to wrapped pallets, fun when every conveyor, machine and department counts?
// Date: 2026-12-04
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// Units: a sheet stack becomes one bundle; bundlesPerPallet bundles make a pallet. Orders and prices are per pallet.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Time and start ----
  secondsPerHour: { value: 10, min: 3, max: 30, step: 1 },       // real seconds per game hour at 1x
  openHour: { value: 7, min: 5, max: 10, step: 1 },
  closeHour: { value: 19, min: 14, max: 23, step: 1 },
  startCash: { value: 220000, min: 20000, max: 1000000, step: 5000 },
  startOperators: { value: 4, min: 0, max: 20, step: 1 },
  startForklifts: { value: 1, min: 0, max: 5, step: 1 },
  startSheets: { value: 12, min: 0, max: 60, step: 1 },          // C sheet stacks in the sheet store
  firstOrderQty: { value: 3, min: 1, max: 10, step: 1 },         // pallets in the tutorial order

  // ---- Conveyors ----
  beltSpeed: { value: 24, min: 4, max: 80, step: 1 },            // tiles per game hour
  bufCap: { value: 2, min: 1, max: 8, step: 1 },                 // items in a machine's infeed or outfeed
  reelBufCap: { value: 4, min: 1, max: 12, step: 1 },            // reels at the corrugator's reel stands

  // ---- Machine speed: items per game hour at level 1, full crew ----
  rateFG: { value: 6, min: 1, max: 30, step: 0.5 },              // folder-gluer
  rateFlexo: { value: 7, min: 1, max: 30, step: 0.5 },
  rateFlatbed: { value: 5, min: 1, max: 30, step: 0.5 },
  rateRDC: { value: 9, min: 1, max: 30, step: 0.5 },
  rateInliner: { value: 8, min: 1, max: 30, step: 0.5 },
  rateCorrugator: { value: 14, min: 1, max: 60, step: 1 },       // sheet stacks per hour
  ratePalletizer: { value: 12, min: 1, max: 40, step: 1 },       // bundles per hour
  rateStrapper: { value: 8, min: 1, max: 40, step: 1 },          // pallets per hour
  rateWrapper: { value: 6, min: 1, max: 40, step: 1 },
  rateSheetStore: { value: 12, min: 1, max: 60, step: 1 },       // stacks released per hour
  rateReelStore: { value: 10, min: 1, max: 60, step: 1 },
  speedUpgradeGain: { value: 0.3, min: 0.05, max: 1, step: 0.05 },
  maxLevel: { value: 3, min: 1, max: 5, step: 1 },
  changeoverHours: { value: 0.4, min: 0, max: 3, step: 0.05 },   // new design on a converting machine
  corrChangeHours: { value: 0.25, min: 0, max: 2, step: 0.05 },  // corrugator grade change
  palletWaitHours: { value: 0.5, min: 0.05, max: 4, step: 0.05 },// a part pallet leaves after this
  bundlesPerPallet: { value: 2, min: 1, max: 6, step: 1 },

  // ---- Crews ----
  crewFG: { value: 2, min: 1, max: 6, step: 1 },
  crewFlexo: { value: 2, min: 1, max: 6, step: 1 },
  crewFlatbed: { value: 2, min: 1, max: 6, step: 1 },
  crewRDC: { value: 2, min: 1, max: 6, step: 1 },
  crewInliner: { value: 3, min: 1, max: 8, step: 1 },
  crewCorrugator: { value: 4, min: 1, max: 10, step: 1 },

  // ---- Corrugator ----
  reelsC: { value: 0.5, min: 0.1, max: 3, step: 0.05 },          // reels per sheet stack
  reelsBC: { value: 0.8, min: 0.1, max: 3, step: 0.05 },
  reelsE: { value: 0.45, min: 0.1, max: 3, step: 0.05 },
  steamCostPerHour: { value: 60, min: 0, max: 1000, step: 5 },   // boiler fuel while running
  glueCostPerHour: { value: 30, min: 0, max: 1000, step: 5 },    // starch while running

  // ---- Tool shops ----
  plateHours: { value: 3, min: 0.25, max: 24, step: 0.25 },      // make a printing plate
  inkHours: { value: 0.75, min: 0.1, max: 8, step: 0.05 },       // mix a job's ink
  dieHours: { value: 4, min: 0.25, max: 24, step: 0.25 },        // make a cutting die
  repairHours: { value: 1.5, min: 0.1, max: 12, step: 0.1 },     // repair a worn plate or die
  plateCost: { value: 900, min: 0, max: 10000, step: 50 },
  inkCost: { value: 120, min: 0, max: 2000, step: 10 },
  dieCostFlat: { value: 1800, min: 0, max: 20000, step: 100 },
  dieCostRotary: { value: 2600, min: 0, max: 20000, step: 100 },
  repairFrac: { value: 0.3, min: 0, max: 1, step: 0.05 },
  plateLife: { value: 40, min: 2, max: 400, step: 1 },           // items before a plate wears
  dieLife: { value: 50, min: 2, max: 400, step: 1 },

  // ---- Room places ----
  capOffice: { value: 4, min: 1, max: 12, step: 1 },
  capWorkshop: { value: 3, min: 1, max: 12, step: 1 },
  capLab: { value: 3, min: 1, max: 12, step: 1 },
  capShop: { value: 2, min: 1, max: 12, step: 1 },

  // ---- Breakdowns and maintenance ----
  breakdownPerHour: { value: 0.05, min: 0, max: 0.5, step: 0.01 },
  reliabilityFactor: { value: 0.6, min: 0.2, max: 1, step: 0.05 },
  fixHours: { value: 0.8, min: 0.1, max: 4, step: 0.1 },
  contractorHours: { value: 2, min: 0.5, max: 6, step: 0.25 },
  contractorCost: { value: 900, min: 0, max: 5000, step: 50 },
  pmCutPerTech: { value: 0.12, min: 0, max: 0.4, step: 0.02 },
  pmCutMax: { value: 0.5, min: 0, max: 0.9, step: 0.05 },

  // ---- Quality ----
  defectBase: { value: 0.05, min: 0, max: 0.4, step: 0.01 },
  machinesPerInspector: { value: 3, min: 1, max: 8, step: 1 },
  complaintRefund: { value: 0.5, min: 0, max: 1, step: 0.05 },
  complaintRep: { value: 3, min: 0, max: 15, step: 1 },
  certCoverage: { value: 0.5, min: 0, max: 1, step: 0.05 },
  certCost: { value: 12000, min: 0, max: 80000, step: 1000 },
  certHours: { value: 8, min: 1, max: 48, step: 1 },

  // ---- Line managers ----
  machinesPerManager: { value: 4, min: 1, max: 10, step: 1 },
  mgrSpeedBonus: { value: 0.12, min: 0, max: 0.5, step: 0.01 },
  mgrBreakdownCut: { value: 0.3, min: 0, max: 0.8, step: 0.05 },

  // ---- Lean improvements ----
  leanCost: { value: 18000, min: 0, max: 100000, step: 1000 },
  leanCostGrowth: { value: 1.4, min: 1, max: 3, step: 0.05 },
  leanHours: { value: 16, min: 2, max: 72, step: 1 },
  leanSpeed: { value: 1.1, min: 1, max: 1.5, step: 0.01 },       // 5S
  leanChangeover: { value: 0.5, min: 0.1, max: 1, step: 0.05 },  // SMED
  leanBreakdown: { value: 0.5, min: 0.1, max: 1, step: 0.05 },   // TPM
  kanbanCap: { value: 14, min: 3, max: 60, step: 1 },            // items on the floor before release stops
  leanDefect: { value: 0.4, min: 0.1, max: 1, step: 0.05 },      // Poka-yoke
  leanRepair: { value: 0.6, min: 0.1, max: 1, step: 0.05 },      // Andon

  // ---- Forklifts and walking ----
  forkliftSpeed: { value: 90, min: 10, max: 200, step: 5 },      // tiles per game hour
  handleHours: { value: 0.03, min: 0, max: 0.5, step: 0.01 },
  walkSpeed: { value: 30, min: 5, max: 100, step: 1 },

  // ---- Stores ----
  sheetStoreCap: { value: 36, min: 4, max: 200, step: 2 },       // sheet stacks per sheet store
  reelStoreCap: { value: 30, min: 4, max: 200, step: 2 },
  warehouseCap: { value: 40, min: 4, max: 200, step: 2 },        // bundles per warehouse

  // ---- Wages per person per day, and running costs ----
  wageOperator: { value: 220, min: 0, max: 1000, step: 10 },
  wageForklift: { value: 230, min: 0, max: 1000, step: 10 },
  wageSales: { value: 300, min: 0, max: 1000, step: 10 },
  wagePlanner: { value: 280, min: 0, max: 1000, step: 10 },
  wageManager: { value: 400, min: 0, max: 1500, step: 10 },
  wageMaint: { value: 260, min: 0, max: 1000, step: 10 },
  wageQuality: { value: 250, min: 0, max: 1000, step: 10 },
  wagePlate: { value: 250, min: 0, max: 1000, step: 10 },
  wageInk: { value: 240, min: 0, max: 1000, step: 10 },
  wageDie: { value: 260, min: 0, max: 1000, step: 10 },
  hireCost: { value: 300, min: 0, max: 3000, step: 50 },
  overheadHall: { value: 700, min: 0, max: 5000, step: 50 },
  powerPerMachine: { value: 120, min: 0, max: 1000, step: 10 },

  // ---- Prices to build ($) ----
  costFG: { value: 60000, min: 5000, max: 500000, step: 1000 },
  costFlexo: { value: 90000, min: 5000, max: 500000, step: 1000 },
  costFlatbed: { value: 80000, min: 5000, max: 500000, step: 1000 },
  costRDC: { value: 110000, min: 5000, max: 500000, step: 1000 },
  costInliner: { value: 260000, min: 5000, max: 1000000, step: 5000 },
  costCorrugator: { value: 320000, min: 20000, max: 2000000, step: 5000 },
  costBoiler: { value: 45000, min: 1000, max: 300000, step: 1000 },
  costGlueKitchen: { value: 30000, min: 1000, max: 300000, step: 1000 },
  costReelStore: { value: 15000, min: 1000, max: 100000, step: 500 },
  costPalletizer: { value: 22000, min: 1000, max: 200000, step: 1000 },
  costStrapper: { value: 12000, min: 1000, max: 200000, step: 1000 },
  costWrapper: { value: 16000, min: 1000, max: 200000, step: 1000 },
  costSheetStore: { value: 8000, min: 500, max: 100000, step: 500 },
  costWarehouse: { value: 14000, min: 500, max: 100000, step: 500 },
  costDock: { value: 12000, min: 1000, max: 80000, step: 500 },
  costOffice: { value: 14000, min: 1000, max: 80000, step: 500 },
  costMaintShop: { value: 16000, min: 1000, max: 80000, step: 500 },
  costQualityLab: { value: 18000, min: 1000, max: 80000, step: 500 },
  costPlateShop: { value: 24000, min: 1000, max: 120000, step: 500 },
  costColourKitchen: { value: 20000, min: 1000, max: 120000, step: 500 },
  costDieShop: { value: 26000, min: 1000, max: 120000, step: 500 },
  costBelt: { value: 150, min: 0, max: 2000, step: 10 },         // per conveyor tile
  costDiverter: { value: 1500, min: 0, max: 20000, step: 100 },
  costPipe: { value: 100, min: 0, max: 2000, step: 10 },         // per pipe tile
  costHall2: { value: 90000, min: 5000, max: 500000, step: 5000 },
  costHall3: { value: 140000, min: 5000, max: 800000, step: 5000 },
  upgradeFrac: { value: 0.35, min: 0.05, max: 1.5, step: 0.05 },
  sellFrac: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Material ----
  sheetC: { value: 150, min: 10, max: 2000, step: 10 },          // $ per bought sheet stack
  sheetBC: { value: 240, min: 10, max: 2000, step: 10 },
  sheetE: { value: 180, min: 10, max: 2000, step: 10 },
  sheetLot: { value: 12, min: 1, max: 60, step: 1 },
  deliveryHours: { value: 2, min: 0.25, max: 8, step: 0.25 },
  reelPrice: { value: 170, min: 10, max: 1000, step: 5 },
  reelLot: { value: 12, min: 1, max: 60, step: 1 },
  paperDrift: { value: 0.06, min: 0, max: 0.3, step: 0.01 },
  paperRevert: { value: 0.25, min: 0, max: 1, step: 0.05 },
  paperSpike: { value: 1.3, min: 1, max: 2, step: 0.05 },
  paperSpikeDay: { value: 3, min: 1, max: 30, step: 1 },

  // ---- Packing value: share of the pallet price ----
  looseFactor: { value: 0.75, min: 0.1, max: 1, step: 0.05 },    // loose bundles
  palletFactor: { value: 0.86, min: 0.1, max: 1, step: 0.01 },   // on a pallet
  strapFactor: { value: 0.92, min: 0.1, max: 1, step: 0.01 },    // strapped; wrapped pays in full

  // ---- Market and spot orders ($ per pallet) ----
  priceRSC: { value: 900, min: 50, max: 5000, step: 10 },
  priceDW: { value: 1300, min: 50, max: 5000, step: 10 },
  pricePrinted: { value: 1450, min: 50, max: 5000, step: 10 },
  priceTray: { value: 1250, min: 50, max: 5000, step: 10 },
  priceCrash: { value: 2300, min: 50, max: 5000, step: 10 },
  priceDisplay: { value: 2800, min: 50, max: 6000, step: 10 },
  elasticity: { value: 3, min: 0.5, max: 6, step: 0.25 },
  ownerLeads: { value: 0.3, min: 0, max: 3, step: 0.05 },        // offers per hour with no sales reps
  leadsPerSales: { value: 0.35, min: 0, max: 3, step: 0.05 },
  qtyMin: { value: 2, min: 1, max: 30, step: 1 },
  qtyMax: { value: 6, min: 2, max: 60, step: 1 },
  dueMax: { value: 3, min: 1, max: 8, step: 1 },
  offerLife: { value: 4, min: 0.5, max: 12, step: 0.5 },
  maxOffers: { value: 5, min: 1, max: 10, step: 1 },
  rushPremium: { value: 1.45, min: 1, max: 3, step: 0.05 },
  latePenalty: { value: 0.3, min: 0, max: 1, step: 0.05 },
  cancelAfterDays: { value: 2, min: 1, max: 5, step: 1 },
  truckMoveHours: { value: 0.3, min: 0.05, max: 2, step: 0.05 },
  truckWaitHours: { value: 2, min: 0.25, max: 12, step: 0.25 },  // an order truck at the dock leaves with a part load after this
  warehouseCallFill: { value: 0.7, min: 0.1, max: 1, step: 0.05 }, // warehouse this full: trucks come for part loads
  brokerFactor: { value: 0.5, min: 0, max: 1, step: 0.05 },      // share of the market price a broker pays for surplus
  goalReward: { value: 15000, min: 0, max: 200000, step: 1000 }, // cash for goal 1; goal n pays n times this

  // ---- Accounts (contracts) ----
  pitchHours: { value: 12, min: 1, max: 48, step: 1 },
  pitchCooldownDays: { value: 2, min: 0, max: 10, step: 1 },
  calloffWaitHours: { value: 4, min: 0.5, max: 12, step: 0.5 },
  shortfallPenalty: { value: 0.4, min: 0, max: 1, step: 0.05 },
  shortfallRep: { value: 4, min: 0, max: 20, step: 1 },
  strikesToLose: { value: 3, min: 1, max: 10, step: 1 },
  contractBonusRep: { value: 6, min: 0, max: 20, step: 1 },
  nationalCalloffsToWin: { value: 5, min: 1, max: 30, step: 1 },

  // ---- Seasons ----
  seasonCycle: { value: 8, min: 2, max: 30, step: 1 },
  busyFrom: { value: 4, min: 1, max: 30, step: 1 },
  busyTo: { value: 7, min: 1, max: 30, step: 1 },
  busyOrderMult: { value: 1.5, min: 0.5, max: 3, step: 0.05 },
  calmOrderMult: { value: 0.7, min: 0.1, max: 1.5, step: 0.05 },
  busyRushChance: { value: 0.3, min: 0, max: 1, step: 0.05 },
  calmRushChance: { value: 0.03, min: 0, max: 1, step: 0.01 },

  // ---- Reputation and goals ----
  repStart: { value: 55, min: 0, max: 100, step: 1 },
  onTimeRep: { value: 2, min: 0, max: 10, step: 1 },
  lateRep: { value: 5, min: 0, max: 30, step: 1 },
  cancelRep: { value: 8, min: 0, max: 30, step: 1 },
  g2Orders: { value: 5, min: 1, max: 50, step: 1 },              // Converter
  g3Orders: { value: 10, min: 1, max: 80, step: 1 },             // Certified converter
  g4Sheets: { value: 60, min: 1, max: 600, step: 1 },            // Integrated plant: own sheet stacks

  // ---- Camera ----
  panSpeed: { value: 620, min: 100, max: 2000, step: 20 },
  zoomMin: { value: 0.3, min: 0.2, max: 1, step: 0.05 },
  zoomMax: { value: 1.8, min: 1, max: 3, step: 0.05 },
  zoomStart: { value: 0.55, min: 0.2, max: 2, step: 0.01 },
};

// Hall widths in tiles (the hall is 20 tiles deep): the start and two extensions.
window.HALL_WIDTHS = [26, 34, 44];

// What stands in the hall on day 1: [kind, column, row, rotation].
window.START_LAYOUT = [
  ['office', 2, 2, 0],
  ['sheetstore', 2, 9, 0],
  ['warehouse', 20, 13, 0],
  ['dock', 21, 19, 0],
];

// Key accounts: big customers that need a contract. price is $ per pallet.
window.ACCOUNTS = [
  { name: 'Harbor Fish Co.', tier: 'Regional', product: 'rsc', callQty: 4, every: 2, price: 920, stock: 4, days: 12, col: '#2b9bb0' },
  { name: 'Kettle and Co.', tier: 'Regional', product: 'printed', callQty: 4, every: 2, price: 1480, stock: 4, days: 12, col: '#b3473b' },
  { name: 'Atlas Appliances', tier: 'Regional', product: 'dw', callQty: 3, every: 2, price: 1340, stock: 3, days: 12, col: '#8a5bd1' },
  { name: 'Summit Electronics', tier: 'Regional', product: 'tray', callQty: 4, every: 2, price: 1280, stock: 4, days: 12, col: '#2f5f8f' },
  { name: 'Northway Grocery Group', tier: 'National', product: 'printed', callQty: 6, every: 1, price: 1420, stock: 8, days: 15, col: '#3c8d5a' },
  { name: 'Crestline Retail', tier: 'National', product: 'crash', callQty: 4, every: 1, price: 2360, stock: 6, days: 15, col: '#d93b3b' },
  { name: 'Meridian Home', tier: 'National', product: 'display', callQty: 3, every: 1, price: 2900, stock: 4, days: 15, col: '#7a4fb0' },
];

// Difficulty: multipliers on the values above.
window.DIFFICULTY = [
  { name: 'Easy', cash: 1.4, paper: 0.85, breakdown: 0.5, orders: 1.15, rush: 0.6, dueExtra: 1 },
  { name: 'Normal', cash: 1, paper: 1, breakdown: 1, orders: 1, rush: 1, dueExtra: 0 },
  { name: 'Hard', cash: 0.75, paper: 1.2, breakdown: 1.5, orders: 0.85, rush: 1.5, dueExtra: -1 },
];
