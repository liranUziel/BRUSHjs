import { BRUSHcanvas } from "./Bcanvas.js";
import { BRUSHanimation } from "./Banimation.js";
import { BRUSHkeyboard } from "./Bkeyboard.js";
// Init will be called to load all BRUSH components
// Etch componanets will run it's own init to append it's own function and propeties to the window
const init = () =>{
    const scriptName = import.meta.url.split('/').pop();
    console.log(`${scriptName} init is runinng`);
    BRUSHcanvas.Init();
    BRUSHanimation.Init();
    BRUSHcanvas.createCanvas();
    BRUSHkeyboard.Init();
}

export default init;
