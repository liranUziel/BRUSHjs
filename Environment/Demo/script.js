let r;
function init(){
    onKeyboardPress(move)
    r = createShape("Rect");
    drawShape(r);
}

function draw(){
    clearCanvas();
    drawShape(r);
}

function move(e){
    switch (e.key) {
        case 'a':
            r.move(-5,0);
            break;
        case 'd':
            r.move(5,0);
            break;
        case 'w':
            r.move(0,-5);
            break;
        case 's':
            r.move(0,5);
            break;    
        default:
            break;
    }
}