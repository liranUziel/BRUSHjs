/**
 * BRUSHcanvas class for handling canvas operations in BrushJS
 */
import { readArgs } from './Butils.js';

export class BRUSHcanvas {
    // Global properties for the canvas and its context
    static #CANVAS = undefined;
    static #CONTEXT = undefined;    
    static #STYLE = {fill: "black", stroke: "black"};
    static #WIDTH = 600;
    static #HEIGHT = 400;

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

    static init(){
        if (typeof window === 'undefined') {
            throw new Error("BRUSHcanvas.init() must be called in a browser environment.");
        }
        if(window.createCanvas) {
            console.warn("createCanvas() was already called. Using the existing canvas.");
            return;
        }
        window.createCanvas = BRUSHcanvas.createCanvas;
        window.circle = BRUSHcanvas.circle;
    }
    

}