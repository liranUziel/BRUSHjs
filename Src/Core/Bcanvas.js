

class BRUSHcanvas{
    #Canvas;
    #Context;
    #CanvasProperties;
    constructor(config={}){
        this.#CanvasProperties = {};
        this.#Canvas = undefined;
        this.#Context = undefined;
    }
    createCanvas(width = 600,height = 300){
        const localCanvas = this.#fincCanvas();
        if(localCanvas !== undefined){
            this.#updatePropeties(localCanvas,width,height);
        }else{
            //we can create a new canvas
            const canvas = document.createElement("canvas");
            this.#updatePropeties(canvas,width,height);
            document.body.append(canvas);
        }
    }
    clearCanvas(){
        if(this.#Canvas !== undefined){
            throw new Error('no canvas found');
        }else{
            this.#Context.clearRect(0,0,this.#CanvasProperties.width,this.#CanvasProperties.height);
        }
    }
    #updatePropeties(canvas,width,height){
        canvas.id = "BRUSHcanvas";
        this.#CanvasProperties["id"] = "BRUSHcanvas";
        canvas.width = width;
        canvas.height = height;
        this.#CanvasProperties["width"] = width;
        this.#CanvasProperties["height"] = height;
        this.#Canvas = canvas;
        this.#Context = canvas.getContext("2d");
    }
    #fincCanvas(){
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
}

export default BRUSHcanvas;