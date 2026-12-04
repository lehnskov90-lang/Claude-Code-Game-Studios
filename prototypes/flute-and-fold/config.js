// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is balancing a five-stage box line against a stream of orders, prices and rush jobs fun for 15 in-game days?
// Date: 2026-12-04
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// The unit of product is one pallet (about 1,000 boxes or 1,000 sheets).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Time ----
  secondsPerHour: { value: 10, min: 3, max: 20, step: 1 },        // real seconds per game hour at 1x
  openHour: { value: 7, min: 5, max: 10, step: 1 },              // shift starts
  closeHour: { value: 19, min: 14, max: 23, step: 1 },           // shift ends; the day summary follows

  // ---- Machine speed: pallets per hour at level 1, full crew ----
  rateFFG: { value: 1.3, min: 0.5, max: 10, step: 0.1 },         // flexo folder-gluer
  rateRDC: { value: 1.0, min: 0.5, max: 10, step: 0.1 },         // rotary die-cutter
  rateFlatbed: { value: 0.8, min: 0.5, max: 10, step: 0.1 },     // flatbed die-cutter
  rateSFG: { value: 1.1, min: 0.5, max: 10, step: 0.1 },         // specialty folder-gluer
  rateCorrugator: { value: 3.5, min: 1, max: 20, step: 0.5 },      // sheet pallets per hour
  speedUpgradeGain: { value: 0.3, min: 0.05, max: 1, step: 0.05 }, // +rate per speed level above 1
  maxLevel: { value: 3, min: 1, max: 5, step: 1 },
  bufCap: { value: 2, min: 1, max: 6, step: 1 },                 // pallets at a machine's infeed or outfeed
  corrOutCap: { value: 4, min: 1, max: 10, step: 1 },            // corrugator stacker outfeed
  changeoverHours: { value: 0.6, min: 0, max: 3, step: 0.05 },   // setup when a machine switches product
  corrChangeHours: { value: 0.3, min: 0, max: 2, step: 0.05 },   // corrugator grade change
  plannerChangeoverCut: { value: 0.2, min: 0, max: 0.5, step: 0.05 }, // per planner, up to 2 planners

  // ---- Crews ----
  crewFFG: { value: 2, min: 1, max: 6, step: 1 },
  crewRDC: { value: 2, min: 1, max: 6, step: 1 },
  crewFlatbed: { value: 2, min: 1, max: 6, step: 1 },
  crewSFG: { value: 2, min: 1, max: 6, step: 1 },
  crewCorrugator: { value: 4, min: 1, max: 10, step: 1 },

  // ---- Breakdowns and maintenance ----
  breakdownPerHour: { value: 0.07, min: 0, max: 0.5, step: 0.01 }, // chance per running hour, reliability 1
  reliabilityFactor: { value: 0.6, min: 0.2, max: 1, step: 0.05 }, // breakdown multiplier per reliability level
  fixHours: { value: 0.8, min: 0.1, max: 4, step: 0.1 },         // a technician's repair time
  contractorHours: { value: 2, min: 0.5, max: 6, step: 0.25 },   // outside contractor: wait plus repair
  contractorCost: { value: 900, min: 0, max: 5000, step: 50 },
  pmCutPerTech: { value: 0.12, min: 0, max: 0.4, step: 0.02 },   // preventive maintenance: fewer breakdowns per technician
  pmCutMax: { value: 0.5, min: 0, max: 0.9, step: 0.05 },

  // ---- Quality ----
  defectBase: { value: 0.07, min: 0, max: 0.4, step: 0.01 },     // chance a pallet is defective
  machinesPerInspector: { value: 3, min: 1, max: 8, step: 1 },   // converting machines one inspector covers
  complaintRefund: { value: 0.5, min: 0, max: 1, step: 0.05 },   // refund share of a defective pallet shipped
  complaintRep: { value: 3, min: 0, max: 15, step: 1 },
  certCoverage: { value: 0.5, min: 0, max: 1, step: 0.05 },      // quality coverage needed for the ISO 9001 audit
  certCost: { value: 12000, min: 0, max: 80000, step: 1000 },
  certHours: { value: 8, min: 1, max: 48, step: 1 },

  // ---- Line managers ----
  machinesPerManager: { value: 4, min: 1, max: 10, step: 1 },
  mgrSpeedBonus: { value: 0.12, min: 0, max: 0.5, step: 0.01 },  // speed at full manager coverage
  mgrBreakdownCut: { value: 0.3, min: 0, max: 0.8, step: 0.05 },
  unmanagedLimit: { value: 3, min: 1, max: 10, step: 1 },        // more machines than this without managers slow down
  unmanagedPenalty: { value: 0.15, min: 0, max: 0.5, step: 0.01 },

  // ---- Lean consultant ----
  leanCost: { value: 20000, min: 0, max: 100000, step: 1000 },   // first project; each next one costs 50% more
  leanHours: { value: 24, min: 4, max: 72, step: 2 },            // working hours a kaizen project takes
  leanChangeover: { value: 0.65, min: 0.2, max: 1, step: 0.05 }, // SMED: changeover multiplier
  leanSpeed: { value: 1.08, min: 1, max: 1.5, step: 0.01 },      // 5S and standard work
  leanBreakdown: { value: 0.7, min: 0.2, max: 1, step: 0.05 },   // TPM
  leanForklift: { value: 1.2, min: 1, max: 2, step: 0.05 },      // spaghetti diagram
  leanDefect: { value: 0.7, min: 0.2, max: 1, step: 0.05 },      // quality circles

  // ---- Forklifts and walking ----
  forkliftSpeed: { value: 90, min: 10, max: 200, step: 5 },      // tiles per game hour
  handleHours: { value: 0.03, min: 0, max: 0.5, step: 0.01 },    // pick or drop a pallet
  walkSpeed: { value: 30, min: 5, max: 100, step: 1 },           // staff on foot, tiles per hour
  rackCap: { value: 8, min: 2, max: 20, step: 1 },               // pallets per racking bay
  reelStoreCap: { value: 24, min: 4, max: 100, step: 2 },        // paper reels per reel store

  // ---- Wages per person per day, and running costs ----
  wageOperator: { value: 180, min: 0, max: 1000, step: 10 },
  wageForklift: { value: 200, min: 0, max: 1000, step: 10 },
  wageSales: { value: 280, min: 0, max: 1000, step: 10 },
  wagePlanner: { value: 260, min: 0, max: 1000, step: 10 },
  wageMaint: { value: 240, min: 0, max: 1000, step: 10 },
  wageQuality: { value: 230, min: 0, max: 1000, step: 10 },
  wageManager: { value: 340, min: 0, max: 1500, step: 10 },
  hireCost: { value: 300, min: 0, max: 3000, step: 50 },         // recruiting cost per hire
  deskPerOffice: { value: 4, min: 1, max: 10, step: 1 },         // sales and planner desks per office
  overheadHall: { value: 600, min: 0, max: 5000, step: 50 },     // per day per hall section
  powerPerMachine: { value: 110, min: 0, max: 1000, step: 10 },  // per production machine per day

  // ---- Building and machine prices ($) ----
  costFFG: { value: 60000, min: 5000, max: 400000, step: 1000 },
  costRDC: { value: 75000, min: 5000, max: 400000, step: 1000 },
  costFlatbed: { value: 95000, min: 5000, max: 400000, step: 1000 },
  costSFG: { value: 65000, min: 5000, max: 400000, step: 1000 },
  costCorrugator: { value: 180000, min: 20000, max: 1000000, step: 5000 },
  costBoiler: { value: 30000, min: 1000, max: 200000, step: 1000 },
  costStarch: { value: 22000, min: 1000, max: 200000, step: 1000 },
  costReelStore: { value: 12000, min: 1000, max: 100000, step: 500 },
  costRack: { value: 5000, min: 500, max: 50000, step: 500 },
  costDock: { value: 12000, min: 1000, max: 80000, step: 500 },
  costBaler: { value: 9000, min: 500, max: 80000, step: 500 },
  costOffice: { value: 14000, min: 1000, max: 80000, step: 500 },
  costHall2: { value: 90000, min: 5000, max: 500000, step: 5000 },
  costHall3: { value: 140000, min: 5000, max: 800000, step: 5000 },
  costPrintUnit: { value: 18000, min: 1000, max: 100000, step: 500 }, // each extra flexo print unit
  upgradeFrac: { value: 0.35, min: 0.05, max: 1.5, step: 0.05 }, // upgrade = machine price x this x level
  sellFrac: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Material ----
  sheetC: { value: 480, min: 20, max: 2000, step: 10 },          // $ per pallet of bought C-flute sheets
  sheetBC: { value: 800, min: 20, max: 2000, step: 10 },         // double-wall
  sheetE: { value: 600, min: 20, max: 2000, step: 10 },          // fine E-flute
  sheetLot: { value: 6, min: 1, max: 24, step: 1 },              // pallets per sheet order (one truck)
  deliveryHours: { value: 2, min: 0.25, max: 8, step: 0.25 },    // from order to truck at the dock
  reelPrice: { value: 90, min: 10, max: 500, step: 5 },          // $ per paper reel
  reelLot: { value: 12, min: 1, max: 48, step: 1 },
  reelsC: { value: 2, min: 0.2, max: 4, step: 0.1 },             // reels per corrugated sheet pallet
  reelsBC: { value: 3.4, min: 0.2, max: 4, step: 0.1 },
  reelsE: { value: 1.8, min: 0.2, max: 4, step: 0.1 },
  trimValue: { value: 28, min: 0, max: 100, step: 1 },           // $ of baled trim waste per pallet converted
  paperDrift: { value: 0.06, min: 0, max: 0.3, step: 0.01 },     // daily random move of the paper index
  paperRevert: { value: 0.25, min: 0, max: 1, step: 0.05 },
  paperSpike: { value: 1.35, min: 1, max: 2, step: 0.05 },       // mill strike on the spike day
  paperSpikeDay: { value: 3, min: 1, max: 30, step: 1 },

  // ---- Market and spot orders ----
  priceRSC: { value: 880, min: 50, max: 3000, step: 10 },        // $ per pallet the market pays
  pricePrinted: { value: 1280, min: 50, max: 3000, step: 10 },
  priceDW: { value: 1520, min: 50, max: 3000, step: 10 },
  priceTray: { value: 1120, min: 50, max: 3000, step: 10 },
  priceCrash: { value: 2100, min: 50, max: 4000, step: 10 },
  priceStep: { value: 20, min: 1, max: 100, step: 1 },
  elasticity: { value: 3, min: 0.5, max: 6, step: 0.25 },        // order rate x (market / your price) ^ this
  ownerLeads: { value: 0.3, min: 0, max: 3, step: 0.05 },        // spot offers per hour with no sales reps
  leadsPerSales: { value: 0.35, min: 0, max: 3, step: 0.05 },
  qtyMin: { value: 3, min: 1, max: 30, step: 1 },                // pallets per spot order
  qtyMax: { value: 9, min: 2, max: 60, step: 1 },
  dueMax: { value: 3, min: 1, max: 8, step: 1 },
  offerLife: { value: 4, min: 0.5, max: 12, step: 0.5 },         // hours an offer waits
  maxOffers: { value: 5, min: 1, max: 10, step: 1 },
  rushPremium: { value: 1.45, min: 1, max: 3, step: 0.05 },
  latePenalty: { value: 0.3, min: 0, max: 1, step: 0.05 },
  cancelAfterDays: { value: 2, min: 1, max: 5, step: 1 },
  truckMoveHours: { value: 0.3, min: 0.05, max: 2, step: 0.05 }, // a truck backing in or pulling out

  // ---- Accounts (contracts) ----
  pitchHours: { value: 12, min: 1, max: 48, step: 1 },           // a sales rep's time on a pitch
  pitchCooldownDays: { value: 2, min: 0, max: 10, step: 1 },
  calloffWaitHours: { value: 4, min: 0.5, max: 12, step: 0.5 },  // a call-off truck waits this long
  shortfallPenalty: { value: 0.4, min: 0, max: 1, step: 0.05 },  // of the missing pallets' value
  shortfallRep: { value: 4, min: 0, max: 20, step: 1 },
  strikesToLose: { value: 3, min: 1, max: 10, step: 1 },
  contractBonusRep: { value: 6, min: 0, max: 20, step: 1 },
  nationalCalloffsToWin: { value: 5, min: 1, max: 30, step: 1 },

  // ---- Seasons ----
  seasonCycle: { value: 8, min: 2, max: 30, step: 1 },           // days per season cycle
  busyFrom: { value: 4, min: 1, max: 30, step: 1 },              // busy days within a cycle, from..to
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
  g2Orders: { value: 8, min: 1, max: 50, step: 1 },              // orders delivered for the converter goal
  g3Sheets: { value: 30, min: 1, max: 300, step: 1 },            // own sheet pallets for the integrated goal

  // ---- Camera ----
  panSpeed: { value: 620, min: 100, max: 2000, step: 20 },
  zoomMin: { value: 0.35, min: 0.2, max: 1, step: 0.05 },
  zoomMax: { value: 1.6, min: 1, max: 3, step: 0.05 },
  zoomStart: { value: 0.62, min: 0.2, max: 2, step: 0.02 },
};

// Hall sections: width in tiles (the hall is 14 tiles deep).
window.HALL_WIDTHS = [20, 28, 36];

// Key accounts: big customers that need a contract. Data, the strength of each is here.
window.ACCOUNTS = [
  { name: 'Harbor Fish Co.', tier: 'Regional', product: 'rsc', callQty: 5, every: 2, price: 900, stock: 5, days: 12, col: '#2b9bb0' },
  { name: 'Kettle and Co.', tier: 'Regional', product: 'printed', callQty: 5, every: 2, price: 1300, stock: 5, days: 12, col: '#b3473b' },
  { name: 'Atlas Appliances', tier: 'Regional', product: 'dw', callQty: 4, every: 2, price: 1560, stock: 4, days: 12, col: '#8a5bd1' },
  { name: 'Summit Electronics', tier: 'Regional', product: 'tray', callQty: 5, every: 2, price: 1150, stock: 5, days: 12, col: '#2f5f8f' },
  { name: 'Northway Grocery Group', tier: 'National', product: 'printed', callQty: 10, every: 1, price: 1280, stock: 14, days: 15, col: '#3c8d5a' },
  { name: 'Crestline Retail', tier: 'National', product: 'crash', callQty: 8, every: 1, price: 2160, stock: 12, days: 15, col: '#d93b3b' },
];

// Scenarios.
window.SCENARIOS = [
  {
    name: 'Greenfield', blurb: 'An almost empty hall, a small crew and some sheets. Grow into a national supplier.',
    cash: 180000, hall: 0, tutorial: true, goalsDone: [], sheets: { C: 4 },
    staff: { operator: 2, forklift: 1, sales: 0, planner: 0, maint: 0, quality: 0, manager: 0 },
    objects: [['office', 2, 2, 0], ['dock', 13, 13, 0], ['rack', 3, 12, 0]],
  },
  {
    name: 'Turnaround', blurb: 'A cramped, badly laid-out plant with thin cash. Fix the flow and make it pay.',
    cash: 70000, hall: 0, tutorial: false, goalsDone: ['g1'], sheets: { C: 6, BC: 2 },
    staff: { operator: 4, forklift: 1, sales: 1, planner: 0, maint: 0, quality: 0, manager: 0 },
    objects: [['office', 2, 2, 0], ['dock', 4, 13, 0], ['rack', 16, 2, 0], ['rack', 16, 4, 0], ['ffg', 2, 8, 0], ['ffg', 12, 8, 0], ['rdc', 9, 2, 0]],
  },
];

// Difficulty: multipliers on the values above.
window.DIFFICULTY = [
  { name: 'Easy', cash: 1.4, paper: 0.85, breakdown: 0.5, orders: 1.15, rush: 0.6, dueExtra: 1 },
  { name: 'Normal', cash: 1, paper: 1, breakdown: 1, orders: 1, rush: 1, dueExtra: 0 },
  { name: 'Hard', cash: 0.75, paper: 1.2, breakdown: 1.5, orders: 0.85, rush: 1.5, dueExtra: -1 },
];
