# ELMADI 3D

A kitchen planner for carpenters. You describe the cabinets, it draws the kitchen, lists every piece to cut, lays the pieces out on the boards and tells you roughly what it will cost.

It runs in the browser, works on a phone or a computer, and speaks Arabic and French.

![An L-shaped kitchen in ELMADI 3D, with the form on the left and the 3D preview on the right](docs/screenshots/app.png)

## Why it exists

Planning an MDF kitchen usually means a sketch on paper, a calculator, and a cutting list copied out by hand. Change one cabinet and you start again.

Here, you change the cabinet and everything else follows: the drawing, the pieces, the boards and the price.

## What you can do with it

### Start from the shape of the room

Pick a straight, L or U-shaped kitchen, then a worktop: wood, laminate, marble, granite, quartz or stainless steel. For an L or a U, you can put a cabinet in each corner: a diagonal one, or a normal closed one that follows the L. A corner stays empty, with no worktop over it, until you add a cabinet there.

If you know the length of the walls, the height of the ceiling and the height of the worktop, type them in. The app then shows how much room is left on each wall, warns you when the units don't fit, and gives new base cabinets the right height. You can also type the depth of the worktop. Without it, the worktop follows the cabinets, with the overhang you choose. Wall cabinets go up to the ceiling. The worktop shows see-through where there are no units yet, and only counts once there are. Units start from the far end of the side walls and from the middle of the back wall, or from the corner cabinet if there is one.

The client or project, the kitchen section, the form to add something, the list of what you added and the prices section fold into one line each. Click the line to open them. Problems still show when they are closed. The cutting list, the cutting plans and the cost details fold too, and are always printed in full. Every section stays open or closed the next time you open the app. On a computer, the preview stays on screen while you scroll through the form.

Walls with nothing on them yet are outlined on the floor, so you can see what is left to fill and add a cabinet right there.

![A U-shaped kitchen with two empty walls outlined on the floor](docs/screenshots/empty-walls.png)

### Build each cabinet the way you would make it

There are base, wall, tall and corner cabinets. For each one you choose:

- the width, height and depth
- the doors, and how they open: hinged, sliding, or lifting up or down
- the drawers, shelves and vertical dividers
- the thickness of the back, or no back at all
- the height of the legs, visible or hidden behind a plinth
- one colour for the body and another for the fronts

Fridges, ovens, stoves, sinks, dishwashers, washing machines, hoods, microwaves, TVs, tables and chairs come in standard sizes that you can change. They take their place in the drawing but are left out of the cutting list and the cost, since you don't build them.

Each one goes where it belongs:

- **Fridges** stand at the end of the worktop, never in the middle of it. With side walls, they go at the far end of one of them.
- **Dishwashers, washing machines and ovens** go under the worktop, in an MDF box. Type the size of the appliance and the app works out the box. It can stand on the floor, stand on legs, or sit against the worktop with its sides down to the floor. The box is cut and counted like a cabinet.
- **Microwaves** stand on the worktop, over the cabinet you choose.

A fridge, a microwave or a TV can also stand on a small MDF holder. You choose its height and color, and it is counted too.

### Add the aluminium doors and windows

Choose a door or a window, its bar, its size, and the wall it goes on. Any of the four walls will do, even one without cabinets. If you use the front wall, you can type how far it is from the back wall. The side walls then go on to it, so a window can be past the cabinets. It is drawn in that wall, in 2D and 3D. In 3D it is built from the real shape of its bars, with the glass in the groove, the handles and the hinges. Choose whether it opens into the kitchen or outwards, then click its handle to open or close it, from either side of the wall. If a cabinet is in the way, it stays closed and the app says which one. Type how far it is from the corner and from the floor, or leave the place empty and the app finds one. You can then drag it along the wall, and lock it from the list once it is in the right place.

The units make room for it: cabinets and the worktop stop at a door, and wall cabinets leave a window free. If there isn't enough room, the app shows it in red.

Doors and windows for other rooms stay outside of the kitchen. They are drawn next to it in 2D. All of them are in the cutting list, in a cutting plan for the bars, and in the cost.

### Look at it before you cut it

Drag a unit along its wall, in 2D or 3D, to swap it with the ones next to it. It snaps into place when you let go, and corner cabinets stay put. Once you have typed the length of a wall, you can also drag a unit to any free room on it, away from the others or past the first one. Bring it back against them and they are one row again. Click a unit to see which one it is: its card in the list and its number light up for three seconds. It works the other way too: click a card to see its unit on the drawing. Zoom with the mouse wheel or two fingers, in 2D and 3D, and double-click to see everything again. To open or close a door or a drawer in 3D, click its handle.

Turn the kitchen around in 3D, zoom in, and open the doors and drawers. If two of them would hit each other in a corner, the app tells you which ones.

![The same kitchen in 3D with its doors and drawers open](docs/screenshots/3d-open.png)

The 2D view shows each wall from the front, with the usual dashed lines for the door openings. A button on the drawing, in 2D and 3D, hides the measurements, then the walls too, then shows everything again. With the walls hidden you see the finished design: nothing can be dragged by mistake, but you can still turn it, zoom, and open the doors.

![Front view of the left and back walls](docs/screenshots/2d.png)

The app also spots cabinets that don't reach the worktop, for example next to a dishwasher. It tells you how much space there is. You can make them taller in one click, or close the gap with a strip, in MDF or in the same material as the worktop. A worktop strip is counted in the meters of worktop, as a part of a 60 cm wide one.

Units that are less deep than the worktop stand at the front of it, so that all the fronts are in line. The app shows the space left behind each one, and can make the cabinets deeper in one click. Appliances keep their size. These notes have their own section, which only appears when something needs adjusting. When a unit is higher than the worktop, the same section can raise the worktop to the height it needs. Height and depth can be adjusted there for all the cabinets at once, or for a single one from its card, and undone.

### Get the cutting list and the board layout

Every piece is listed with its size and quantity, then placed on boards, grouped by thickness and colour. The boards are 280 × 207 cm, unless you type another size in the materials and prices. The thin ones of 3 and 4 mm have their own size. The layout uses only straight cuts from edge to edge, as on a panel saw, and allows for the width of the blade.

![Pieces laid out on two MDF boards, 91% and 95% used](docs/screenshots/cutting-plan.png)

### Estimate the cost

The estimate covers boards, edge banding, hinges, slides, handles, legs and the worktop, in Moroccan dirhams.

![Cost table with quantities, unit prices and totals](docs/screenshots/cost.png)

**The prices that come with the app are only examples.** Enter your own before you give anyone a quote. Labour, transport and appliances are not included.

### Keep every design

Give each design two names: the client or project it is for, and its own, so one client can have several designs. It is saved by itself after every change, and is still there after you print, reload the page or close the browser. The app shows when it was last changed, and warns you if the browser could not save it. Pick another design from the list, or start a new one. Two designs cannot have the same names: the app warns you, then opens the one you already have or gives the new one a number. You can save the open design to a file, and open it again on this computer or a different one. Files are named `client_or_project__design__date_time`, and so is the PDF when you print. Opening a file only adds to your designs: it never replaces or deletes those you have.

When you print or save as PDF, the name and the date appear at the top, with a line to write the name by hand if you haven't typed it. The 2D view, the 3D view and a drawing of each aluminium door or window are all printed, whichever view is on the screen.

### Work in Arabic or French

One button switches the whole app, including the right-to-left layout.

![The same kitchen with the interface in Arabic](docs/screenshots/app-ar.png)

## Try it

There is nothing to install or build. Download the project and serve the folder with any local web server:

```bash
git clone https://github.com/Choaib-ELMADI/elmadi_3d.git
cd elmadi_3d
python -m http.server 8000
```

Then open `http://localhost:8000`. The Live Server extension for VS Code works just as well.

## Good to know

- **Your data stays in your browser.** There is no account and no server. It also means that clearing the browser's data erases your designs, and that they don't follow you to another browser, device or address. Save them to a file from time to time.
- **Check the measurements before you cut.** The app does the arithmetic, but you know your walls, your hardware and your saw.
- **Some things are simplified.** Diagonal worktop joints are drawn in a basic way, and the special hinges of corner cabinets are priced like ordinary ones.

## Under the hood

The whole app is one HTML file, with plain JavaScript and no libraries. The 3D view is drawn by hand on a canvas and the cutting plans are SVG.

| File | What it does |
| --- | --- |
| `index.html` | The whole app: interface, calculations and drawing |
| `docs/screenshots/` | The pictures on this page |

## Author

Made by [Choaib ELMADI](https://github.com/Choaib-ELMADI).
