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

**Pitch:** Run a corrugated box plant: paper reels in, boxes out, keeping corrugator, printer, cutter and folder-gluer in balance while rush orders stack up and trucks wait at the dock.

**Genre:** management tycoon (production line)

**Controls:** mouse: click a tile to place a machine or conveyor (ghost preview with its price), click a machine to upgrade or set its speed, click an order to accept or decline; drag or WASD to pan, scroll to zoom; Space pause, 1/2/3 game speed. *(guessed)*

**Question:** Is balancing a five-stage box line against a stream of orders, prices and rush jobs fun for 15 in-game days?

**Hooks:** You see real boxes travel the line: flat board off the corrugator, printed, cut and folded, with the bottleneck shown as a growing pile of board in front of the slow machine.

**Intent:** staged failure *(you said: bankrupt restarts; calm and busy seasons)*

## Look and references
- Look: clean isometric factory diorama. Kraft-brown board and boxes (#b98a55) are the product; safety-yellow machines (#f2c230) with black-yellow hazard trim are what you build; blue-grey concrete floor with painted lane lines (#5d6b78 / #c9d1d8); teal for money and on-time, red for jams and late. Signature detail: every machine has a stack-light (green/amber/red) you read across the floor, and a pile of flat board grows in front of a starved or slow machine. Every figure drawn, no emoji, no plain circles.
- References: Shapez 2 (clean readable machine diorama) *(inferred (strong))*, RollerCoaster Tycoon (watching the place work) *(guessed)*
- View: 2.5D isometric · Camera: fixed angled isometric with pan and zoom

## First minute
The plant opens with a corrugator already feeding a conveyor to a folder-gluer and the shipping dock. One order waits: "200 plain shipping boxes, Local Grocer, due day 2". You accept it and kraft board starts flowing; boxes stack on a pallet at the dock and money ticks up from the truck. A second order asks for *printed* boxes: the game points you to place a printer between corrugator and folder. It snaps in with its price, and the hook pays off: board piles up in front of the slow printer while the folder-gluer's stack light goes amber, starved. The first upgrade fixes it.

## Challenge
Days 1–2 teach the line. Around day 3 a big rush order lands while the paper reel price rises: capacity can't cover everyone, so you choose which customer gets served, and late orders cost penalties and reputation. Machines jam when pushed, and a jam must be fixed fast. Seasons alternate: busy weeks (rush orders, trucks waiting) and calm weeks (a trickle, time to retune). Going bankrupt restarts the plant. A difficulty setting (Easy/Normal/Hard) scales starting cash, paper prices, jam rate and order pressure.

## Core loop
- Accept orders (box type, quantity, price, due day), set your price per box, decline what you can't make.
- Lay out and upgrade machines so the five stages stay balanced; watch where board piles up.
- Ship pallets to trucks for money; pay paper, wages and late penalties.
- End-of-day summary (earned, spent, on-time %), goals unlock new machines and box types; repeat to day 15, or go bankrupt and restart.

## Goal & fail state
- Win: by day 15, $250k in the bank and a 95% on-time delivery rate, and the national retailer contract is yours.
- Lose: money below zero at the end of a day: the plant closes and the run restarts.

## Features
- [x] Five-stage line on an isometric grid (corrugator → printer → cutter → folder-gluer → shipping) with conveyors, ghost placement and visible board and boxes moving through it
- [x] Throughput balance: each machine has a speed; buffer piles show the bottleneck; stack lights show running, starved, jammed
- [x] Orders board: accept or decline, due days, rush orders, late penalties, on-time %
- [x] Pricing: set your price per box type, which shifts how many orders come in
- [x] Machine upgrades (speed, reliability) and jams you click to fix
- [x] Unlocks by goals: plain shipping box → printed retail box → heavy double-wall board
- [x] Paper reel price that moves day to day
- [x] Busy and calm seasons alternating (thin stand-in)
- [x] Difficulty setting: Easy / Normal / Hard
- [x] Scenario select: "National Contract" plus one short alternate scenario (thin stand-in)
- [x] Money in and out on screen with where it came from, goals now / today / run, and an end-of-day summary with a save

## Your systems
- machine line corrugator → printer → cutter → folder-gluer → shipping · in the slice
- taking orders · in the slice
- setting prices · in the slice
- upgrading machines · in the slice
- new machines and box types unlocked by goals · in the slice
- set scenarios with their own target · thin stand-in *(guessed)*
- busy and calm seasons · thin stand-in *(guessed)*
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
1. The slice: the National Contract scenario, day 1 to day 15: the five-stage line with visible flow and bottlenecks, orders with rush jobs, pricing, upgrades and jams, unlocks, paper prices, seasons, difficulty, day summaries, the win at $250k and 95% on time, and the restart on bankruptcy.
2. More scenarios and box types, tuned after play.

---
**Kill condition:** if balancing the line still feels like waiting rather than deciding after two tuning rounds. *(guessed)*

**Who it's for / what they feel:** tycoon and factory fans who like spotting the bottleneck, fixing it and watching the money roll in. *(guessed)*

**Games you love / don't:** none given.
