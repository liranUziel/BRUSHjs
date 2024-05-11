export class BRUSHshape{
    constructor(){
        
    }
    get properties(){
        throw new Error("getter for Properties is not defined");
    }
    static createShape = (type) =>{
        switch(type){
            case "Rect":
                return new BRUSHrect();
                break;
            case "Circle":
                return new BRUSHcircle();
                break;
        }
    }
  
}
export class BRUSHrect extends BRUSHshape{
    #properties;
    constructor(width = 25,height = 25,x = 0,y = 0,toFill=true){
        super();
        this.#properties = {};
        const pos = {x,y};
        this.#properties["pos"] = pos;
        this.#properties["color"] = "CornflowerBlue";
        this.#properties["width"] = width;
        this.#properties["height"] = height;
        this.#properties["name"] = "Rect";
        this.#properties["toFill"] = toFill;
        if(width !== height){
            console.error(`Invalid size, width and height must be equal, Got ${width} x ${height}`);
        }
    }
    setSize(width = 10,height = 10){
        this.#properties.width = width;
        this.#properties.height = height
    }
    setPos(postion = {x:0,y:0}){
        this.#properties.x = x;
        this.#properties.y = y;
    }
    get properties(){
        return this.#properties;
    }
    move(dx,dy){
        this.#properties.pos.x += dx;
        this.#properties.pos.y += dy;
    }
}

export class BRUSHtriangle extends BRUSHshape{
    #properties;
    constructor(points = [{x:10,y:10},{x:100,y:150},{x:200,y:10}]){
        super();
        this.#properties = {};
        this.#properties["name"] = "Triangle";
        this.#properties["points"] = points;
        this.#properties["toFill"] = false;
    }

    get properties(){
        return this.#properties;
    }
    
}


export class BRUSHcircle extends BRUSHshape{
    #properties;
    constructor(x = 50,y = 50,r = 10){
        super();
        this.#properties = {};
        const pos = {x,y};
        this.#properties = pos;
        this.#properties["name"] = "Circle";
        this.#properties["r"] = r;              //r - radius
        this.#properties["toFill"] = false;
    }
    setRadius(radius){
        this.#properties["r"] = radius;
    }
    get properties(){
        return this.#properties;
    }
}

