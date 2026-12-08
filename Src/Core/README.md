# Core

The part of BrushJS everything else needs: it starts the library, owns the canvas, and holds the helpers other files share.

## The files

| File | What it does |
| --- | --- |
| `Bcore.js` | The entry point. It starts each part of the library. Today that's one call: `BRUSHcanvas.init()`. |
| `Bcanvas.js` | The `BRUSHcanvas` class: the canvas, its 2D context, the current style, and the drawing functions `createCanvas()` and `circle()`. |
| `Butils.js` | Small helpers used by more than one function. Today that's `readArgs()`. |

## How a function becomes global

`BRUSHcanvas` keeps everything as static members, and its `init()` copies the public functions onto `window`:

```js
window.createCanvas = BRUSHcanvas.createCanvas;
window.circle = BRUSHcanvas.circle;
```

That's why a sketch can call `circle()` without importing anything. `Bcore.js` calls `init()` as soon as it loads, so `Bcore.js` has to come before the sketch on the page.

If `window.createCanvas` already exists, another script is using that name. `init()` then warns in the console and adds nothing, so it never overwrites someone else's function.

## Why the methods say `BRUSHcanvas.#CONTEXT`, not `this.#CONTEXT`

A sketch calls `circle()` on its own, not as `BRUSHcanvas.circle()`. Called that way, `this` is `undefined`, so `this.#CONTEXT` would crash. Naming the class, `BRUSHcanvas.#CONTEXT`, works however the function is called.

## The state `BRUSHcanvas` keeps

| Field | What it is |
| --- | --- |
| `#CANVAS` | The `<canvas>` element, once `createCanvas()` has made it |
| `#CONTEXT` | Its 2D drawing context |
| `#STYLE` | The current style: `{ fill: "white", stroke: "black", strokeWeight: 1 }` |

## The helper: `readArgs(args, names)`

Lets one function take its arguments by position or as one object:

```js
readArgs([10, 20, 5], ["x", "y", "r"])
// -> { values: { x: 10, y: 20, r: 5 }, options: {} }

readArgs([{ x: 10, y: 20, r: 5 }, { fill: false }], ["x", "y", "r"])
// -> { values: { x: 10, y: 20, r: 5 }, options: { fill: false } }
```

If the first argument is an object (and not an array), it holds the values, and the second argument is the options. Otherwise, `names` says which position is which, and whatever comes after them is the options. When there are no options, `options` is `{}`.

`readArgs` knows nothing about circles. A rectangle will call it with `["x", "y", "w", "h"]`.

## Rules every drawing function follows

1. **No canvas yet → throw** an error that says to call `createCanvas()` first.
2. **Read the arguments with `readArgs`**, and throw a `TypeError` if any value isn't a number.
3. **Choose the fill and the stroke with `if` statements**, the same way for each:
   - the option is `false` → none (`null`)
   - the option is a string → that colour, for this shape only
   - anything else → the current style
4. **Fill first, then stroke**, each only if it isn't `null`. A stroke is centred on the shape's edge, so a fill drawn after it would cover the inner half of the outline.
