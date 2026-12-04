// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is balancing a five-stage box line against a stream of orders, prices and rush jobs fun for 15 in-game days?
// Date: 2026-12-04
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// One "bundle" is 100 boxes: machines make bundles, orders ask for boxes.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Time ----
  secondsPerHour: { value: 8, min: 3, max: 20, step: 1 },        // real seconds per game hour at 1x
  openHour: { value: 8, min: 6, max: 10, step: 1 },              // shift starts (24h clock)
  closeHour: { value: 18, min: 14, max: 22, step: 1 },           // shift ends; the day summary follows

  // ---- Machines: speed in bundles (100 boxes) per game hour at level 1 ----
  rateCorrugator: { value: 8, min: 2, max: 20, step: 0.5 },
  ratePrinter: { value: 3.2, min: 1, max: 10, step: 0.1 },
  rateCutter: { value: 5, min: 1, max: 12, step: 0.1 },
  rateFolder: { value: 4.5, min: 1, max: 12, step: 0.1 },
  rateDock: { value: 9, min: 2, max: 20, step: 0.5 },
  fastMachineMult: { value: 1.8, min: 1, max: 3, step: 0.1 },    // rotary die-cutter / jumbo folder-gluer speed
  speedUpgradeGain: { value: 0.35, min: 0.1, max: 1, step: 0.05 }, // +rate per speed level above 1
  fastModeMult: { value: 1.35, min: 1, max: 2, step: 0.05 },     // "Fast" mode speed
  fastModeJamMult: { value: 3, min: 1, max: 6, step: 0.5 },      // "Fast" mode jam chance multiplier
  doubleCorrugatorFactor: { value: 0.55, min: 0.2, max: 1, step: 0.05 }, // double-wall runs slower on the corrugator
  doubleCutterFactor: { value: 0.8, min: 0.3, max: 1, step: 0.05 },
  maxLevel: { value: 3, min: 1, max: 5, step: 1 },
  pileCap: { value: 12, min: 4, max: 24, step: 1 },              // bundles a buffer pile can hold
  bypassHours: { value: 0.06, min: 0.01, max: 0.5, step: 0.01 }, // hours to move one plain bundle past the printers
  flightHours: { value: 0.14, min: 0.03, max: 0.5, step: 0.01 }, // hours a bundle rides a conveyor

  // ---- Jams ----
  jamChance: { value: 0.022, min: 0, max: 0.2, step: 0.002 },    // per bundle finished, at reliability 1
  reliabilityFactor: { value: 0.55, min: 0.2, max: 1, step: 0.05 }, // jam chance multiplier per reliability level
  fixHours: { value: 0.25, min: 0.05, max: 2, step: 0.05 },      // mechanic time to clear a jam
  repairCost: { value: 120, min: 0, max: 1000, step: 10 },       // $ per jam cleared

  // ---- Costs ($) ----
  costCorrugator: { value: 45000, min: 5000, max: 150000, step: 1000 },
  costPrinter: { value: 16000, min: 2000, max: 60000, step: 500 },
  costCutter: { value: 12000, min: 2000, max: 60000, step: 500 },
  costRotary: { value: 28000, min: 5000, max: 90000, step: 1000 },
  costFolder: { value: 14000, min: 2000, max: 60000, step: 500 },
  costJumbo: { value: 30000, min: 5000, max: 90000, step: 1000 },
  costDock: { value: 9000, min: 1000, max: 40000, step: 500 },
  upgradeFrac: { value: 0.45, min: 0.1, max: 1.5, step: 0.05 },  // upgrade cost = machine cost x this x current level
  sellFrac: { value: 0.5, min: 0, max: 1, step: 0.05 },          // refund when selling a machine
  wageCorrugator: { value: 600, min: 0, max: 3000, step: 50 },   // $ per machine per day
  wagePrinter: { value: 300, min: 0, max: 2000, step: 25 },
  wageCutter: { value: 250, min: 0, max: 2000, step: 25 },
  wageFolder: { value: 250, min: 0, max: 2000, step: 25 },
  wageDock: { value: 150, min: 0, max: 2000, step: 25 },
  overhead: { value: 800, min: 0, max: 5000, step: 50 },         // $ per day: power, rent, office

  // ---- Paper ----
  paperBase: { value: 60, min: 10, max: 200, step: 1 },          // $ per reel; one reel makes one bundle of single-wall
  paperStart: { value: 20, min: 0, max: 100, step: 1 },          // reels in stock at the start
  paperMaxStock: { value: 60, min: 10, max: 200, step: 5 },
  paperBuyLot: { value: 10, min: 1, max: 50, step: 1 },          // reels per Buy click
  paperSpotPremium: { value: 1.3, min: 1, max: 3, step: 0.05 },  // price multiplier when stock runs out
  paperDrift: { value: 0.07, min: 0, max: 0.3, step: 0.01 },     // daily random move, +/- fraction
  paperRevert: { value: 0.25, min: 0, max: 1, step: 0.05 },      // daily pull back toward the base price

  // ---- Market and orders ----
  marketPlain: { value: 2.8, min: 0.5, max: 10, step: 0.1 },     // $ per box the market pays
  marketPrinted: { value: 4.2, min: 0.5, max: 12, step: 0.1 },
  marketDouble: { value: 5.2, min: 0.5, max: 15, step: 0.1 },
  priceStep: { value: 0.1, min: 0.01, max: 1, step: 0.01 },      // $ per click on the price buttons
  elasticity: { value: 3, min: 0.5, max: 6, step: 0.25 },        // demand = (market / your price) ^ this
  ordersPlain: { value: 0.45, min: 0, max: 3, step: 0.05 },      // offers per game hour at market price
  ordersPrinted: { value: 0.4, min: 0, max: 3, step: 0.05 },
  ordersDouble: { value: 0.3, min: 0, max: 3, step: 0.05 },
  dayOneOrderMult: { value: 0.5, min: 0, max: 2, step: 0.05 },   // gentler first day in the tutorial scenario
  qtyMin: { value: 4, min: 1, max: 30, step: 1 },                // bundles per order
  qtyMax: { value: 14, min: 2, max: 60, step: 1 },
  dueMax: { value: 3, min: 1, max: 6, step: 1 },                 // days until due, at most
  offerLife: { value: 3, min: 0.5, max: 10, step: 0.5 },         // game hours an offer waits
  maxOffers: { value: 5, min: 1, max: 10, step: 1 },
  rushPremium: { value: 1.5, min: 1, max: 3, step: 0.05 },
  rushQtyMult: { value: 1.6, min: 1, max: 4, step: 0.1 },
  bigRushBundles: { value: 30, min: 5, max: 80, step: 1 },       // the scripted rush order's size
  latePenalty: { value: 0.3, min: 0, max: 1, step: 0.05 },       // fraction of the order's value lost when late
  cancelAfterDays: { value: 2, min: 1, max: 5, step: 1 },        // days past due before the customer cancels
  truckAwayHours: { value: 0.6, min: 0.1, max: 3, step: 0.1 },   // a dock waits for the next truck

  // ---- Seasons ----
  busyOrderMult: { value: 1.5, min: 0.5, max: 3, step: 0.05 },
  calmOrderMult: { value: 0.6, min: 0.1, max: 1.5, step: 0.05 },
  busyRushChance: { value: 0.3, min: 0, max: 1, step: 0.05 },    // share of offers that are rush jobs
  calmRushChance: { value: 0.03, min: 0, max: 1, step: 0.01 },

  // ---- Reputation ----
  repStart: { value: 60, min: 0, max: 100, step: 1 },
  onTimeRep: { value: 2, min: 0, max: 10, step: 1 },
  lateRep: { value: 6, min: 0, max: 30, step: 1 },
  cancelRep: { value: 8, min: 0, max: 30, step: 1 },
  dayGoalRep: { value: 3, min: 0, max: 10, step: 1 },
  dayGoalBase: { value: 1000, min: 0, max: 10000, step: 100 },   // boxes to ship on day 1 for the day goal
  dayGoalPerDay: { value: 450, min: 0, max: 3000, step: 50 },    // more each day after

  // ---- Camera ----
  panSpeed: { value: 520, min: 100, max: 1500, step: 20 },       // px per second
  zoomMin: { value: 0.6, min: 0.3, max: 1, step: 0.05 },
  zoomMax: { value: 1.9, min: 1, max: 3, step: 0.05 },
};

// Scenarios: set targets. Season schedule is data, its strength is in CONFIG above.
window.SCENARIOS = [
  {
    name: 'National Contract', blurb: 'Day 15: $250k in the bank and 95% on time wins the national retailer.',
    days: 15, cash: 60000, targetMoney: 250000, targetOnTime: 95, allUnlocked: false, tutorial: true,
    start: [['corrugator', 3], ['cutter', 3], ['folder', 3], ['dock', 3]],
    seasons: [
      { from: 1, to: 2, name: 'Opening week', kind: 'calm' },
      { from: 3, to: 6, name: 'Holiday rush', kind: 'busy' },
      { from: 7, to: 9, name: 'Spring lull', kind: 'calm' },
      { from: 10, to: 13, name: 'Summer peak', kind: 'busy' },
      { from: 14, to: 15, name: 'Quiet close', kind: 'calm' },
    ],
    rushDay: 3, paperSpike: 1.45,
  },
  {
    name: 'Holiday Crunch', blurb: 'A bigger plant, 6 busy days: reach $250k at 90% on time.',
    days: 6, cash: 150000, targetMoney: 250000, targetOnTime: 90, allUnlocked: true, tutorial: false,
    start: [['corrugator', 3], ['printer', 3], ['printer', 5], ['cutter', 3], ['cutter', 5],
      ['folder', 3], ['folder', 5], ['dock', 3], ['dock', 5]],
    seasons: [{ from: 1, to: 6, name: 'Holiday crunch', kind: 'busy' }],
    rushDay: 2, paperSpike: 1.25,
  },
];

// Difficulty: multipliers on the values above.
window.DIFFICULTY = [
  { name: 'Easy', cash: 1.5, paper: 0.85, jam: 0.5, orders: 0.85, rush: 0.6, dueExtra: 1 },
  { name: 'Normal', cash: 1, paper: 1, jam: 1, orders: 1, rush: 1, dueExtra: 0 },
  { name: 'Hard', cash: 0.75, paper: 1.2, jam: 1.6, orders: 1.15, rush: 1.5, dueExtra: -1 },
];
