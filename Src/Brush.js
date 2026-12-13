import { BRUSHcanvas } from './Core/Bcanvas.js';
import { init } from './Core/main.js';

class Brush {

    static init(){
        BRUSHcanvas.init();
        const setup = window.setup ?? null;
        const draw = window.draw ?? null;

        init(setup, draw);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    Brush.init();
});
