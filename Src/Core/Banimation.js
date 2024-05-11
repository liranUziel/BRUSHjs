//let you run animation
//with loops

export class BRUSHanimation{
    static #loopCalls = [];
    static #LOOP_NAME = "draw"
    static #intervalId = null;

    constructor(){
        //Need to setup the preload
        //Need to setup the loader
    }
   
    static Init(){
        BRUSHanimation.#getAllScripts();
        window.runLoop = BRUSHanimation.#runLoop;
        window.loopIT = BRUSHanimation.#loopIT;
        window.noLoop = BRUSHanimation.#stopLoop;
    }
    static #loopIT(){
        BRUSHanimation.#startLoop();;
    }

    static #startLoop() {
        if (!BRUSHanimation.#intervalId) {
            BRUSHanimation.#intervalId = setInterval(() => {
                BRUSHanimation.#runLoop();
            }, 1000); 
        }
    }

    static #stopLoop() {
        if (BRUSHanimation.#intervalId) {
            clearInterval(BRUSHanimation.#intervalId);
            BRUSHanimation.#intervalId = null; 
        }
    }
    static setLoopRate(loopRate){

    }
    static #runLoop(){
        if(BRUSHanimation.#loopCalls.length === 0){
            throw new Error ('No Loops');
        }
        BRUSHanimation.#loopCalls.forEach(func =>{
            func();
        });
    }

    static async #getAllScripts(){
        const allScripts = document.scripts;
        for(let i = 0;i < allScripts.length;i++){
            const src = allScripts[i].src;
            let code = allScripts[i].innerHTML;
            if(!src.includes("brush.js") && src.length > 0){
                if (code.trim() === "") {
                    const response = await fetch(src);
                    code = await response.text();
                } 
            }
            if(code.includes(BRUSHanimation.#LOOP_NAME)){
                this.#parseScriptForMyDraw(code,BRUSHanimation.#LOOP_NAME);
            }
        }
    }
    static #parseScriptForMyDraw(code,name) {
        const myDrawRegex = new RegExp(`\\s*function\\s*${name}(\\s|\\S)*`);
        const match = code.match(myDrawRegex);
        if (match) { 
            const body = match[0].match(/\{(\s|\S)*\}/)[0];
            const func = new Function(body);
            if(name == BRUSHanimation.#LOOP_NAME){
                BRUSHanimation.#loopCalls.push(func);
            }
                
        }
    }
 
}

