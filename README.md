# BRUSHjs

All in one canvas lib.

## BRUSHjs Brush and Core

**Core** (*Bcore.js*) is the main loader and maintaier of all basic BRUSH componnents, adding to `window` object all the function, for easy use.

Bcore import CompanentsInit function from etch components and call it, to setup all the need functions.

<span style="color:orange">TODO</span>:

- Make Bcore look for draw() function in all loaded `.js` files and if it find any one with `draw()`
   function, add it to a `callLoop` and call all of them once every *k* Frams.

