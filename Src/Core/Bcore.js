import {canvasInit} from "./Bcanvas.js";
import { BRUSHanimation } from "./Banimation.js";
// Init will be called to load all BRUSH components
// Etch componanets will run it's own init to append it's own function and propeties to the window
const init = () =>{
    const scriptName = import.meta.url.split('/').pop();
    console.log(`${scriptName} init is runinng`);
    canvasInit();
    BRUSHanimation.Init();
}

export default init;
