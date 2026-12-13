class Main {
    constructor(setup, draw) {
        this.setup = setup ?? null;
        this.draw = draw ?? null;
        if(this.setup) this.setup();
        if(this.draw) requestAnimationFrame(this.drawFrame.bind(this));
    }

    drawFrame() {
        if(this.draw) this.draw();
        requestAnimationFrame(this.drawFrame.bind(this));
    }

}
export function init(setup, draw){
    new Main(setup, draw);
}


    