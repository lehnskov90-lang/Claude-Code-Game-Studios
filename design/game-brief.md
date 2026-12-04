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

After play: It doesn't feel like want I asked for. And I don't need 2 different type of games, but both in one game. Think of all the isomectric simulation games, merged with factorio and shapez - but focused on the real life production of corrugated cardboard boxes. with corrugator -> printer -> die-cut -> folder-gluer - > warehouse -> shipping. A real production need raw materials (paper rolls), heating and glue (glue kitchen that produces glue for the corrugator only), you need at convayor transportation system, color mixing production, die-cut shop that makes and repairs the forms, printing mold shop that makes and repairs the printing mats, flexo machine (Printing on the sheets), flatbed die cut, rotating die cut, in-liner machines, folder-gluer, palletizer, strapper machine and wrapper machine. along with all the departments that is need to run a production. https://claude.ai/artifact/WaKfRXybJN2pVmAqaiG5Gu I have another games that focus on teaching Lean. I like the feel of it.

After play: I feel like it's lacking goals and instructions. Ended up with a full warehouse and nothing getting out.

**Pitch:** An isometric plant builder in the spirit of Factorio and shapez, about the real production of corrugated boxes: lay conveyors from paper reels and sheets through the corrugator, flexo, die-cutters, inliner and folder-gluer to the palletizer, strapper, wrapper, warehouse and the truck, feed the machines from the plate, ink and die shops, staff every department, and run it Lean.

**Genre:** factory builder and management tycoon (conveyor logistics)

**Controls:** mouse: the left rail opens build drawers (Converting, Corrugating, Packing, Logistics, Departments, Plant, Demolish); place a machine on free hall floor (ghost with price, IN and OUT arrows), R rotates, Shift keeps placing; conveyors and pipes: click a start tile, then an end tile (or drag), an end on an IN arrow turns into the machine; a smart diverter sends each item where it is wanted; X demolishes (drag clears an area); click a machine for its station view (status, rate, crew, upgrades, contractor, sell); right panel tabs Orders, Plan, Staff, Supply, Improve, Money; right-drag, WASD or arrows pan, wheel or Q/E zoom; Space or P pause, 1-4 game speed, M mute; right-click or Esc cancels; H or the ? button opens the How to play guide (arrows turn pages); click a step on the goals card for how to do it, - folds the card.

**Question:** Is building and balancing a whole corrugated box plant, from paper reels to wrapped pallets, fun when every conveyor, machine and department counts?

**Hooks:** You watch your plant work item by item: sheet stacks roll down the belts, get printed in the job's ink, die-cut into blanks, folded into bundles, stacked, strapped and film-wrapped into pallets, and forklifts load them onto the customer's truck. Where items pile up is your bottleneck; a Lean coach tells you why.

**Intent:** staged failure *(you said: bankrupt restarts; calm and busy seasons)*

## Look and references
- Look: the Lean Factory feel: warm paper background (#f5ecdc) and paper cards, navy ink text and lines (#1f2a44), teal for good and on time (#1fa6a0), amber for machines and attention (#f2b63d), red for trouble (#c8483d); a soft isometric diorama with a cream hall floor, grey-blue walls, dark conveyor belts and kraft-brown board. A KPI strip on top (Cash, Day, On time, OEE, WIP, Lead time, FPY, Reputation), a build rail on the left, a coach with a hard hat at the bottom. Every machine has a stack light, every figure is drawn, no emoji.
- References: Factorio and shapez (conveyors, item flow) *(you said)*, isometric simulation games *(you said)*, your Lean Factory game (its look and feel) *(you said)*
- View: 2.5D isometric · Camera: fixed angled isometric with pan and zoom

## First minute
An almost empty hall: an office, a sheet store with 12 stacks of C sheets, a warehouse, a dock door, 4 operators and a forklift driver. The How to play guide opens first; Got it closes it. The goals card lists goal 1 as five steps, and the coach points to Converting: you place a folder-gluer. Then Logistics, Conveyor: click the sheet store's OUT, then the folder-gluer's IN. Local Grocer offers 3 pallets of RSC shippers; you accept and sheets start rolling. A conveyor from the folder-gluer's OUT to the warehouse IN, the forklift loads the truck, the money comes in, and the coach says to hire a sales rep.

## Challenge
Days 1-2 teach the belts. Then the plant grows faster than its people and its flow: printed boxes need plates and ink from shops you must build and staff, die-cut boxes need dies, a wrong item at an infeed blocks a belt until a diverter sorts it, changeovers eat the day, machines break with no maintenance, loose bundles sell at a discount without palletizer, strapper and wrapper. Around day 3 the paper price jumps; in peak season rush orders pile up. Contracts send call-off trucks with deadlines and expect safety stock: three short loads lose them. Your own corrugator needs reels, steam and glue by pipe. Wages and overhead come due each night; money below zero closes the plant. Easy / Normal / Hard scale cash, paper, breakdowns and order pressure.

## Core loop
- Lay out machines and conveyors on the hall floor; route each product through its machines with diverters.
- Staff it: operators, forklifts, sales, planners, line managers, maintenance, quality, plate makers, ink technicians, die makers.
- Take orders and contracts, set prices, buy sheets or reels, keep the tool shops ahead of the jobs.
- Read the KPIs, find the bottleneck, buy Lean improvements, reach goals that unlock machines, products and contracts.

## Goal & fail state
- Win: become a National supplier: deliver 5 full call-offs to a national account (after Box plant, Converter, Certified converter with ISO 9001, and Integrated plant with your own corrugator).
- Lose: money below zero at the end of a day: the plant closes and the run restarts.

## Features
- [x] One campaign from an almost empty hall (the two scenarios merged into one game)
- [x] Factorio and shapez style conveyors: click-click or drag L-shaped belts, items move tile by tile, ports with IN and OUT arrows, smart diverters, jams you can see
- [x] The full chain: reel store → corrugator → flexo printer → flatbed or rotary die-cutter → folder-gluer, or the inliner in one pass → palletizer → strapper → stretch wrapper → warehouse → forklift → truck at the dock
- [x] Corrugator fed by paper reels, with steam from a boiler and glue from a glue kitchen through overhead pipes
- [x] Tool shops: the plate shop makes and repairs printing plates, the colour kitchen mixes each job's ink, the die shop makes and repairs flat and rotary dies; tools wear out
- [x] Departments as rooms with places: office (sales, planners, line managers), maintenance workshop, quality lab, plate shop, colour kitchen, die shop
- [x] Products: RSC, double-wall, printed RSC, die-cut tray, crash-lock retail box, printed display box on C, BC and E flute
- [x] Packing value: loose bundles, pallets, strapped and wrapped pallets pay more
- [x] Lean: KPIs (OEE, WIP, lead time, FPY, on time), Lean improvements (5S, SMED, TPM, Kanban pull, Poka-yoke, Andon) by a consultant, and a Lean coach with tips on bottlenecks, WIP, changeovers and waste
- [x] Orders, rush jobs, key-account contracts with call-offs, strikes and safety stock; prices per product
- [x] ISO 9001 audit, defects, scrap and complaints; breakdowns, maintenance, contractors, upgrades
- [x] Goals as step checklists on the goals card, each step with a how-to from the coach and an amber ring on where to click; each goal pays a cash reward
- [x] How to play guide (H or ?): the plant and the chain, conveyors and diverters, a table of what each machine takes, makes and needs, people, KPIs and Lean
- [x] Getting boxes out: accepting an order uses spare stock first; trucks take part loads when the warehouse is filling or a load waits too long; surplus stock sells to a broker at half price; warehouse FULL and forklift-cannot-reach warnings
- [x] Each machine's station view says what it takes, makes and needs
- [x] Hall extensions, peak and steady seasons, paper index, Easy / Normal / Hard, day-end summary, save at day end

## Your systems
- free layout on a plot, hall expansion · in the slice
- conveyor transport with diverters · in the slice
- full production chain with real machines · in the slice
- corrugator with reels, steam and glue · in the slice
- tool shops: plates, ink, dies · in the slice
- staff roles and departments · in the slice
- key accounts with contracts and stock · in the slice
- Lean KPIs, improvements and coach · in the slice
- real-world machine inspiration · in the slice
- taking orders · in the slice
- setting prices · in the slice
- upgrading machines · in the slice
- new machines and box types unlocked by goals · in the slice
- busy and calm seasons · in the slice
- difficulty settings · in the slice *(guessed)*
- goal checklists, rewards and the How to play guide · in the slice
- part loads, stock allocation and the broker · in the slice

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
1. The slice: one campaign from an empty hall to National supplier: conveyors, the full chain, tool shops, departments, Lean KPIs and coach, orders, contracts, corrugator, goals, seasons, difficulty, day summaries, bankruptcy restart.
2. Tuning of rates, prices and wages after play.

---
**Kill condition:** if balancing the line still feels like waiting rather than deciding after two tuning rounds. *(guessed)*

**Who it's for / what they feel:** tycoon and factory fans who like spotting the bottleneck, fixing it and watching the money roll in. *(guessed)*

**Games you love / don't:** your Lean Factory game (its feel).
