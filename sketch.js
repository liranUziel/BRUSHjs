let x = 0;

function setup() {
    createCanvas(400, 200);
}

function draw() {
    background(220);
    circle(x, 100, 20);
    x = Math.min(x + 1,400);

}