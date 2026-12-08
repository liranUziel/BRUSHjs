# BrushJS

![Overlapping circles in yellow, red and blue, drawn with BrushJS](images/thumbnail.png)

A small creative-coding library for the HTML canvas, in plain JavaScript with no dependencies. It's inspired by [p5.js](https://p5js.org/): you call short global functions like `createCanvas()` and `circle()`, and BrushJS does the canvas work for you.

I'm building it to learn how a library like p5 works inside. The rule: I can read p5's [reference](https://p5js.org/reference/) to see how a function should behave, but not p5's source code. Every design decision here is my own.

**Status: early.** It can make a canvas and draw circles. The `setup()` / `draw()` loop is next. See the [roadmap](#roadmap).

## Try it

BrushJS uses ES modules, and browsers don't load modules from a page opened as a file. Run the folder through a local server:

- **VS Code:** install the Live Server extension, then right-click `index.html` → **Open with Live Server**.
- **Terminal:** run `npx serve .` and open the address it prints.

`index.html` loads BrushJS first, then the sketch:

```html
<script type="module" src="./Src/Core/Bcore.js"></script>
<script type="module" src="./sketch.js"></script>
```

The order matters. Modules run in the order they appear on the page, and the sketch can only call `circle()` after BrushJS has added it.

`sketch.js` draws three circles:

```js
createCanvas(400, 200);

circle(80, 100, 50);                                     // numbers: white fill, black outline (the current style)
circle({ x: 200, y: 100, r: 50 }, { stroke: "red" });    // an object: a red outline, this circle only
circle(320, 100, 50, { fill: "gold", stroke: false });   // numbers + options: gold, no outline
```

![A circle with a black outline, a circle with a red outline, and a gold circle with no outline](images/demo.png)

## What it can do so far

### `createCanvas(width = 600, height = 400)`

Makes a new canvas, adds it to the end of the page, and returns the `<canvas>` element. Both sizes are in pixels.

There's one canvas for now: a second call warns in the console and returns the first canvas.

### `circle(...)`

Draws a circle. `r` is the **radius**. (p5's `circle()` takes the diameter, so a p5 example draws its circles twice as big here.)

Pass the numbers by position, or as one object:

```js
circle(100, 100, 25);
circle({ x: 100, y: 100, r: 25 });
```

The object form means anything that already has an `x`, a `y` and an `r` can be drawn as it is: `circle(ball)`.

Both forms take an optional options object last. It changes the style for this one circle only:

| Option | Value | Result |
| --- | --- | --- |
| `fill` | `false` | No fill |
| `fill` | a colour, like `"gold"` | Filled with that colour |
| `fill` | left out | The current fill (white) |
| `stroke` | `false` | No outline |
| `stroke` | a colour, like `"red"` | An outline in that colour |
| `stroke` | left out | The current stroke (black, 1 pixel) |

A colour is any CSS colour: `"red"`, `"#ff8800"`, `"rgb(0 128 255 / 0.5)"`.

**Errors.** Drawing before `createCanvas()` throws an error that says so. If `x`, `y` or `r` isn't a number, for example `circle(100, 100)` or `circle({ x: 1, y: 1, radius: 5 })` (the key should be `r`), it throws a `TypeError` that shows both ways to call it.

## Folders

```
BrushJS/
├── index.html      the demo page
├── sketch.js       the demo sketch
├── images/         pictures for this README and the blog post
└── Src/            the library itself (see Src/README.md)
    └── Core/       the canvas, drawing and helpers (see Src/Core/README.md)
```

## Roadmap

1. ~~A canvas, and a circle you can call two ways~~
2. `fill()`, `stroke()`, `noFill()`, `noStroke()` and `strokeWeight()`, to set the current style
3. The loop: `setup()` runs once, `draw()` runs every frame, with `requestAnimationFrame`
4. A moving circle, to prove the loop works
5. Then one p5 topic at a time: shapes, colour, `push()` and `pop()`, mouse and keyboard, maths, images (with `preload()`), text
6. Placing the canvas anywhere on the page, by passing in your own canvas: `createCanvas(400, 200, myCanvas)`

## License

MIT. See [LICENSE](LICENSE).
