# Game Brief: Flute and Fold

## In your words
Make me a tycoon game, that revolves around corrugator cardboard box.

1. What you run: corrugator → printer → cutter → folder-gluer → shipping , where keeping the machines in balance is the puzzle along with taking orders, setting prices and upgrading machines
2. Stakes: if money runs out the plant closes and the run ends (usual).
3. Progression: Both - new machines and box types (shipping boxes, printed retail boxes, heavy double-wall board) unlock as you reach goals (usual). Or set scenarios, each with its own target?
4. Feel: busy, with rush orders, trucks waiting and a jam to fix fast (usual)? But some seasons are calm, with a steady trickle of orders and time to tune the line just right?
5. Look: a clean isometric factory diorama with an angled camera you can pan and zoom. Kraft-brown board, safety-yellow machines, blue-grey concrete floor, and boxes you can watch move along the conveyors (usual).
6. Challenge: the first real trouble comes around day 3: a big rush order lands while the paper price goes up, and you have to choose which customer gets served. Going bankrupt restarts the plant (usual). Include difficulty settings if players want it harder oor easier
7. Goal: win the national retailer contract by reaching $250k in the bank and a 95% on-time delivery rate by day 15 (usual).
8. a slice of the game, one short session from start to finish (usual)

After play: It's a good prototype. But I want a more realistic simulation of a plant, with operators, planners, sales, maintenance, quality department, Lean consultant, Line manangers. And a more free layout. Like you start with a plot with a plant, nearly empty - sales get customers, start making a profit, expand and upgrade as time goes on. larger customers need contracts and require stock and so on. Also, taking insperation from the real life machines and factories would be great

**Pitch:** Grow a corrugated box plant from an almost empty hall: lay out real-world machines where you like, hire operators, forklift drivers, sales, planners, maintenance, quality and line managers, win contracts that demand stock, and build your own corrugator.

**Genre:** management tycoon (production line)

**Controls:** mouse: pick a machine in the bottom toolbar and place it anywhere on free hall floor (ghost with price and IN/OUT ends), R rotates, Shift keeps placing, right-click or Esc cancels; click a machine for upgrades, contractor and sell (Del); side panel tabs Orders, Sales, Staff, Supply, Money; drag, WASD or arrows pan, wheel or Q/E zoom; Space or P pause, 1-4 game speed, M mute.

**Question:** Is balancing a five-stage box line against a stream of orders, prices and rush jobs fun for 15 in-game days?

**Hooks:** You watch the plant work as a real one does: forklifts carry sheet pallets from the racking to a folder-gluer's infeed and finished pallets to the truck at the dock, operators stand at their machines, a technician walks to a breakdown, and a corrugator's flute wave runs once you build one.

**Intent:** staged failure *(you said: bankrupt restarts; calm and busy seasons)*

## Look and references
- Look: clean isometric factory diorama. Kraft-brown board and boxes (#b98a55) are the product; safety-yellow machines (#f2c230) with black-yellow hazard trim are what you build; blue-grey concrete floor with painted lane lines (#5d6b78 / #c9d1d8); teal for money and on-time, red for jams and late. Signature detail: every machine has a stack-light (green/amber/red) you read across the floor, and a pile of flat board grows in front of a starved or slow machine. Every figure drawn, no emoji, no plain circles.
- References: Shapez 2 (clean readable machine diorama) *(inferred (strong))*, RollerCoaster Tycoon (watching the place work) *(guessed)*
- View: 2.5D isometric · Camera: fixed angled isometric with pan and zoom

## First minute
The Greenfield plot: a bare hall with an office, one dock door, a rack holding 4 pallets of C sheets, 2 operators and a forklift driver. The hint points to the flexo folder-gluer; you place it where you like (R rotates). Local Grocer calls for 3 pallets of RSC shippers; you accept, the forklift feeds sheets to the infeed, the machine runs, boxes stack at the outfeed, the forklift loads the customer's truck and the money arrives. The next hint: hire a sales rep to bring in more customers.

## Challenge
Days 1-2 teach the floor. Then the plant grows faster than its people: unmanned machines, a forklift that cannot keep up, breakdowns with no maintenance, sheet stock that runs out without a planner. Around day 3 the paper price jumps while orders and rush jobs pile up in peak season. Key accounts pay well but send call-off trucks with deadlines: a short load is a strike, three strikes lose the contract, and they expect safety stock. Wages and overhead come due each night; money below zero closes the plant. Easy / Normal / Hard scale cash, paper price, breakdowns and order pressure.

## Core loop
- Lay out machines, racking, docks and utilities on free floor; extend the hall when it fills.
- Hire the staff each part of the plant needs and watch the bottleneck move: crew, forklifts, desks, coverage.
- Take spot orders, set prices, pitch key accounts and keep their stock.
- Ship, get paid, pay wages, paper and overhead at day end; reach goals that unlock machines, products and accounts.

## Goal & fail state
- Win: become a National supplier: ship 5 full call-offs to a national account (after Sheet plant, Converter with ISO 9001, and Integrated plant with your own corrugator).
- Lose: money below zero at the end of a day: the plant closes and the run restarts.

## Features
- [x] Free layout on a plot: place, rotate and sell machines, racking, dock doors, reel store, boiler, starch kitchen, baler and offices anywhere on free hall floor; extend the hall twice
- [x] Real-world machines drawn after real ones: flexo folder-gluer (feeder, print units, slotter, folder, counter-ejector), rotary and flatbed die-cutters, specialty folder-gluer, and a corrugator (reel stands, single facer, bridge, glue machine, double facer, slitter, knife, stacker)
- [x] Staff roles: operators crew machines, forklift drivers move every pallet, sales reps bring leads and pitch, planners cut changeovers and buy material, maintenance fixes and prevents breakdowns, quality catches defects, line managers speed the floor, a Lean consultant runs kaizen steps (SMED, 5S, TPM, spaghetti diagram, quality circles)
- [x] Forklift logistics: pallets travel rack to infeed, outfeed to rack or truck, delivery truck to rack, on paths around what you build
- [x] Orders: spot offers with due days and rush jobs, late penalties, cancellations, on-time %
- [x] Key accounts: Regional and National contracts won by a pitch, with call-off trucks on deadlines, strikes, and safety stock checked each night
- [x] Products and board grades: RSC, printed RSC, double-wall, die-cut tray, crash-lock retail box on C, BC and E flute
- [x] Own corrugator: needs boiler, starch kitchen and reel store; makes sheets from paper reels by grade, auto-planned by a planner
- [x] ISO 9001 audit, defects and complaints
- [x] Pricing per product that shifts demand; paper index that moves day to day with a strike spike
- [x] Machine upgrades (speed, reliability, print units), breakdowns, contractors
- [x] Goals that unlock machines, products and accounts: Sheet plant, Converter, Integrated plant, National supplier
- [x] Peak and steady seasons; Easy / Normal / Hard; two scenarios (Greenfield, Turnaround)
- [x] Money in and out by category, day-end summary, save at day end

## Your systems
- free layout on a plot, hall expansion · in the slice
- staff roles: operators, forklift drivers, sales, planners, maintenance, quality, line managers, Lean consultant · in the slice
- key accounts with contracts and stock · in the slice
- own corrugator and paper reels · in the slice
- real-world machine inspiration · in the slice
- taking orders · in the slice
- setting prices · in the slice
- upgrading machines · in the slice
- new machines and box types unlocked by goals · in the slice
- set scenarios with their own target · thin stand-in *(guessed)*
- busy and calm seasons · in the slice
- difficulty settings · in the slice *(guessed)*

## Keep
-

## Avoid
-

## Out of scope
- research trees: grow it
- several plant sites: grow it
- several currencies: add it as a feature
- loans: change it after play
- long-run balance of money made and spent: grow it

## Build order
1. The slice: Greenfield from an empty hall to National supplier: free layout, staff, forklifts, orders, accounts, corrugator, goals, seasons, difficulty, day summaries, bankruptcy restart.
2. More scenarios, tuning of wages and prices after play.

---
**Kill condition:** if balancing the line still feels like waiting rather than deciding after two tuning rounds. *(guessed)*

**Who it's for / what they feel:** tycoon and factory fans who like spotting the bottleneck, fixing it and watching the money roll in. *(guessed)*

**Games you love / don't:** none given.
