/**
 * BRUSHcanvas class for handling canvas operations in BrushJS
 */
import { readArgs,parseColorArgs } from './Butils.js';

export class BRUSHcanvas {
    // Global properties for the canvas and its context
    static #CANVAS = undefined;
    static #CONTEXT = undefined;    
    static #STYLE = {fill: "white", stroke: "black", strokeWeight: 1};  
    static #WIDTH = 600;
    static #HEIGHT = 400;
    
    static #getColor(color){
        switch (color.type) {
            case 'css':
            case 'hex':
                return color.value;
            case 'array':
                if (color.value.length === 1) {
                    return `rgb(${color.value[0]}, ${color.value[0]}, ${color.value[0]})`;
                }
                if (color.value.length === 2){
                    let alpha = color.value[1];
                    if(alpha >= 1) alpha /= 255;
                    return `rgba(${color.value[0]}, ${color.value[0]}, ${color.value[0]}, ${alpha})`;
                }
                if (color.value.length === 3) {
                    return `rgb(${color.value[0]}, ${color.value[1]}, ${color.value[2]})`;
                } else if (color.value.length === 4) {
                    let alpha = color.value[3];
                    if(alpha >= 1) alpha /= 255;
                    return `rgba(${color.value[0]}, ${color.value[1]}, ${color.value[2]}, ${alpha})`;
                }
            case 'number':
                return `rgb(${color.value[0]}, ${color.value[0]}, ${color.value[0]})`;
        }
    }
    /**
     * Creates the canvas BrushJS draws on, and adds it to the end of the page.
     * Call it once: a second call warns and returns the first canvas.
     *
     * @param {number} [width=600]   the canvas width, in pixels
     * @param {number} [height=400]  the canvas height, in pixels
     * @returns {HTMLCanvasElement}  the canvas element
     * @example
     * createCanvas(400, 200);
     */
    static createCanvas(width=600, height=400) {

        // Only one canvas for now: a second call keeps the first
        if (BRUSHcanvas.#CANVAS) {
            console.warn("createCanvas() was already called. Using the canvas you already have.");
            return BRUSHcanvas.#CANVAS;
        }

        const canvasElement = document.createElement("canvas");
        BRUSHcanvas.#CANVAS = canvasElement;
        BRUSHcanvas.#CONTEXT = canvasElement.getContext("2d");
        
        canvasElement.width = width;
        canvasElement.height = height;
        BRUSHcanvas.#WIDTH = width;
        BRUSHcanvas.#HEIGHT = height;

        document.body.appendChild(canvasElement);
        return BRUSHcanvas.#CANVAS;
    }
     /**
     * Draws a circle. r is the radius (p5's circle() takes the diameter).
     *
     * Pass x, y and r as numbers, or as one { x, y, r } object.
     * An options object can come last: { fill, stroke }, each false (off)
     * or a CSS colour, for this circle only.
     *
     * @example
     * circle(100, 100, 25);
     * circle({ x: 100, y: 100, r: 25 });
     * circle(100, 100, 25, { fill: "gold", stroke: false });
     *
     * @throws {Error}      if createCanvas() wasn't called yet
     * @throws {TypeError}  if x, y or r isn't a number
     */
    static circle(...args) {
        const ctx = BRUSHcanvas.#CONTEXT;
        if (ctx === undefined) {
            throw new Error("Call createCanvas() before circle().");
        }

        const { values: { x, y, r }, options } = readArgs(args, ['x', 'y', 'r']);
        if (![x, y, r].every(Number.isFinite)) {
            throw new TypeError('Use circle(x, y, r) or circle({ x, y, r }), with numbers.');
        }

        let fillColor = BRUSHcanvas.#STYLE.fill;
        if (options.fill === false) {
            fillColor = null;
        } else if (typeof options.fill === "string") {
            fillColor = options.fill;
        }

        let strokeColor = BRUSHcanvas.#STYLE.stroke;
        if (options.stroke === false) {
            strokeColor = null;
        } else if (typeof options.stroke === "string") {
            strokeColor = options.stroke;
        }

        ctx.beginPath();
        ctx.arc(x, y, Math.abs(r), 0, Math.PI * 2);

        if (fillColor !== null) {
            ctx.fillStyle = fillColor;
            ctx.fill();
        }
        if (strokeColor !== null) {
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = BRUSHcanvas.#STYLE.strokeWeight;
            ctx.stroke();
        }
    }

    static rect(...args) {
        const ctx = BRUSHcanvas.#CONTEXT;
        if (ctx === undefined) {
            throw new Error("Call createCanvas() before rect().");
        }

        const { values: { x, y, width, height }, options } = readArgs(args, ['x', 'y', 'width','height']);
        if (![x, y, width, height].every(Number.isFinite)) {
            throw new TypeError('Use rect(x, y, width, height) or rect({ x, y, width, height }), with numbers.');
        }

        let fillColor = BRUSHcanvas.#STYLE.fill;
        if (options.fill === false) {
            fillColor = null;
        } else if (typeof options.fill === "string") {
            fillColor = options.fill;
        }

        let strokeColor = BRUSHcanvas.#STYLE.stroke;
        if (options.stroke === false) {
            strokeColor = null;
        } else if (typeof options.stroke === "string") {
            strokeColor = options.stroke;
        }
        ctx.beginPath();
        ctx.rect(x, y, Math.abs(width), Math.abs(height));

        if (fillColor !== null) {
            ctx.fillStyle = fillColor;
            ctx.fill();
        }
        if (strokeColor !== null) {
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = BRUSHcanvas.#STYLE.strokeWeight;
            ctx.stroke();
        }
    }

    
    static fill(...args) {
        const ctx = BRUSHcanvas.#CONTEXT;

        if (ctx === undefined) {
            throw new Error("Call createCanvas() before fill().");
        }
        const color = parseColorArgs(args);
        if(color === null) {
            console.error("Invalid color arguments for fill()");
            return;
        }
        BRUSHcanvas.#STYLE.fill = BRUSHcanvas.#getColor(color);
    }

    static stroke(...args) {
        const ctx = BRUSHcanvas.#CONTEXT;

        if (ctx === undefined) {
            throw new Error("Call createCanvas() before stroke().");
        }

        const color = parseColorArgs(args);
      
        if(color === null) throw new Error("Invalid color arguments for stroke()");
        BRUSHcanvas.#STYLE.stroke = BRUSHcanvas.#getColor(color);
   
    }
    
    static strokeWeight(weight){
        const ctx = BRUSHcanvas.#CONTEXT;

        if (ctx === undefined) {
            throw new Error("Call createCanvas() before strokeWeight().");
        }

        if (weight === undefined) { 
            return;
        }

        if (!Number.isFinite(weight) || weight <= 0) {
            throw new Error("strokeWeight() requires a positive number.");
        }
        BRUSHcanvas.#STYLE.strokeWeight = weight;
    }

    static background(...args){
        const ctx = BRUSHcanvas.#CONTEXT;

        if (ctx === undefined) {
            throw new Error("Call createCanvas() before background().");
        }
        const color = parseColorArgs(args);
        if(color === null) throw new Error("Invalid color arguments for background()");
        ctx.fillStyle = BRUSHcanvas.#getColor(color);
        ctx.strokeStyle = null;
        ctx.fillRect(0, 0, BRUSHcanvas.#WIDTH, BRUSHcanvas.#HEIGHT);
        ctx.fillStyle = BRUSHcanvas.#STYLE.fill;
        ctx.strokeStyle = BRUSHcanvas.#STYLE.stroke;
       
    }

    static clear(){
        const ctx = BRUSHcanvas.#CONTEXT;

        if (ctx === undefined) {
            throw new Error("Call createCanvas() before clear().");
        }

        ctx.clearRect(0, 0, BRUSHcanvas.#WIDTH, BRUSHcanvas.#HEIGHT);
        
    }

    static noFill(){
        const ctx = BRUSHcanvas.#CONTEXT;

        if (ctx === undefined) {
            throw new Error("Call createCanvas() before noFill().");
        }
        BRUSHcanvas.#STYLE.fill = null;
    }

    static noStroke(){
        const ctx = BRUSHcanvas.#CONTEXT;

        if (ctx === undefined) {
            throw new Error("Call createCanvas() before noStroke().");
        }
        BRUSHcanvas.#STYLE.stroke = null;
    }
    
    static init(){
        if (typeof window === 'undefined') {
            throw new Error("BRUSHcanvas.init() must be called in a browser environment.");
        }
        if(window.createCanvas) {
            console.warn("BrushJS: another script already uses the name createCanvas, so BrushJS didn't add its functions.");
            return;
        }
        window.createCanvas = BRUSHcanvas.createCanvas;
        window.circle = BRUSHcanvas.circle;
        window.fill = BRUSHcanvas.fill;
        window.stroke = BRUSHcanvas.stroke;
        window.strokeWeight = BRUSHcanvas.strokeWeight;
        window.noFill = BRUSHcanvas.noFill;
        window.noStroke = BRUSHcanvas.noStroke;
        window.rect = BRUSHcanvas.rect;
        window.background = BRUSHcanvas.background;
        window.clear = BRUSHcanvas.clear;
    }
    

}