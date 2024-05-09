import BRUSHcanvas from "./Core/Bcanvas.js";
import { BRUSHrect, BRUSHtriangle } from "./Components/Bshapes.js";
const scriptName = import.meta.url.split('/').pop();
console.log(`${scriptName} is runinng`);

const Bcanvas = new BRUSHcanvas();
const Rect = new BRUSHrect();
const Triangle = new BRUSHtriangle();
Bcanvas.createCanvas();
Bcanvas.drawShape(Rect);
Bcanvas.drawShape(Triangle);