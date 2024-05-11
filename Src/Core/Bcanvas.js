import { BRUSHrect, BRUSHshape } from "../Components/Bshapes.js";
import { BRUSHshitftStack } from "../Components/Utils/BshiftStack.js";
/**
 * @name: BRUSHcanvas
 * @author: Liran Uziel
 * @version: 1.0.1
 * @copyright: Liran Uziel 2024
 * 
 * BRUSHcanvas is the only component that interact with the canvas (id = "BRUSHcanvas"). all interaction with the canvas will go throgh this obeject.
 */
export class BRUSHcanvas{
    static #Canvas = undefined;
    static #Context = undefined;
    static #CanvasProperties = {};
    static #CanvasStack = new BRUSHshitftStack(16);
    

    static createCanvas(width = 600,height = 300){
        const localCanvas = BRUSHcanvas.#findCanvas();
        if(localCanvas !== undefined){
            BRUSHcanvas.#updatePropeties(localCanvas,width,height);
        }else{
            //we can create a new canvas
            const canvas = document.createElement("canvas");
            BRUSHcanvas.#updatePropeties(canvas,width,height);
            document.body.append(canvas);
        }
    }
    static clearCanvas(){
        if(BRUSHcanvas.#Canvas === undefined){
            throw new Error('No canvas, use BRUSHcanvas.createCanvas()');
        }else{
            BRUSHcanvas.#Context.clearRect(0,0,BRUSHcanvas.#CanvasProperties.width,BRUSHcanvas.#CanvasProperties.height);
        }
    }
    static drawShape(shape){
        BRUSHcanvas.#CanvasStack.push(shape);
        if(BRUSHcanvas.#Canvas === undefined){
            throw new Error('No canvas, use BRUSHcanvas.createCanvas()');
        }
        if(shape instanceof BRUSHshape){  
            const prop = shape.properties;
            switch (prop.name) {
                case "Rect":
                    BRUSHcanvas.#Context.fillStyle = prop.color;
                    BRUSHcanvas.#Context.fillRect(prop.pos.x,prop.pos.y,prop.width,prop.height);
                    break;
                case "Triangle":
                    const points = shape.properties.points;
                    BRUSHcanvas.#drawConectedPoints(points,prop.toFill);
                    console.info("TODO: implemnet triangle fill");
                    break;
                case "Circle":
                    console.log(prop);
                    BRUSHcanvas.#Context.beginPath();
                    BRUSHcanvas.#Context.arc(prop.x, prop.y,prop.r, 0, 2 * Math.PI);
                    BRUSHcanvas.#Context.stroke();
                    console.info("TODO: implemnet circle fill");
                    break;
                default:
                    throw new Error(`Invalid shape named ${prop.name}`);
            }
        }else{
            throw new Error(`Invalid shape type [see: Bshapes.js]`);
        }   
    }
    static #drawConectedPoints(points,toFill){
        if(!toFill){
            for(let i = 0;i < points.length; i++){
                const begin = points[i];
                const end = (i + 1 === points.length)? points[0] : points[i + 1];
                BRUSHcanvas.#Context.beginPath();
                BRUSHcanvas.#Context.moveTo(begin.x,begin.y);
                BRUSHcanvas.#Context.lineTo(end.x,end.y)
                BRUSHcanvas.#Context.fillStyle = "red";
                BRUSHcanvas.#Context.stroke();
            }
            BRUSHcanvas.#Context.closePath();
        }
    }
    static #updatePropeties(canvas,width,height){
        canvas.id = "BRUSHcanvas";
        BRUSHcanvas.#CanvasProperties["id"] = "BRUSHcanvas";
        canvas.width = width;
        canvas.height = height;
        BRUSHcanvas.#CanvasProperties["width"] = width;
        BRUSHcanvas.#CanvasProperties["height"] = height;
        BRUSHcanvas.#Canvas = canvas;
        BRUSHcanvas.#Context = canvas.getContext("2d");
    }
    static #findCanvas(){
        const localCanvas = document.getElementsByTagName("canvas");
        if(localCanvas.length !== 0 ){
            if(localCanvas.length > 1){
                console.warn(`${document.URL} have more the one canvas, BRUSH will use the first one [marked with id "BRUSHcanvas"]`);
                const BRUSHcanvas = document.getElementById("BRUSHcanvas");
                if(BRUSHcanvas !== null){
                    return BRUSHcanvas;
                }
            }
            return localCanvas[0];
        }else{
            return undefined;
        }
        
    }
    static Init(){
        window.createCanvas = BRUSHcanvas.createCanvas;
        window.clearCanvas  = BRUSHcanvas.clearCanvas;
        window.drawShape    = BRUSHcanvas.drawShape;
        window.cUndo        = BRUSHcanvas.undo
        window.createShape  = BRUSHshape.createShape;
    }
    static addCanvasEvenetListener(event,callback)
    {
        this.#Canvas.addEventListener(event,callback);
    }
    static #getCurrentCanvas(){
        console.log(BRUSHcanvas.#CanvasStack.peek());
        // take CurrentCanvas.
        // if stack index is on top.
        //      shift array down (poping the first one and moving all the rest).
        // push currentCanvas.      
        //
    }
    static #setCurrentCanvas(){
        // take CurrentCanvas from top of the stack.
        // set currentCanvas.      
    }
    
    static undo(){  
        //setting up the stack pop
        const Tshpae = BRUSHcanvas.#CanvasStack.pop();
        console.log(Tshpae);
    }
    static redo(){
        //setting up the stack push
  
    }
}

//TODO: test one