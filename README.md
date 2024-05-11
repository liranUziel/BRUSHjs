
# <img src="logo.svg"></img> BRUSHjs

All in one canvas lib.
Including `BRUSH.js`
```HTML
<script src="../../Src/BRUSH.js" type="module"></script>
```

## BRUSHjs Brush and Core

**Core** (*Bcore.js*) is the main loader and maintaier of all basic BRUSH componnents, adding to `window` object all the function, for easy use.

> [!NOTE] Bcore import Companents `Init` function from etch components and call it, to setup all the needed functions.

**Animation** (*Banimation.js)* is the main animation core, setting up draw loop, by loading all scripts in the client.
And for etch one that is not part of BRUSH.js, will look for `draw()` function and attach it to internal loopCall array.
`Init` will load all `draw()` and set them to run every 1 sec. can be change later base on kFram.s