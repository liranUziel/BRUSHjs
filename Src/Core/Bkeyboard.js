export class BRUSHkeyboard{
    static #keyPressedList = [];
    static #isPressed = false
    constructor(){
        
    }
    static Init(){
        console.log("BRUSHkeyboard init");
        document.addEventListener("keypress",BRUSHkeyboard.keyMointor);
    }
    static isPressed(){
        return BRUSHkeyboard.#isPressed;
    }
    static keyMointor(event){
        BRUSHkeyboard.#keyPressedList.push(event.code);
    }
    static onKeyPrass(callback){
        
        document.addEventListener("keypress",callback);
    }
    static onKeyDown(callback){
        if(!BRUSHkeyboard.#isPressed) BRUSHkeyboard.#isPressed = true;
        document.addEventListener("keydown",callback);
    }
    static onKeyUp(callback){
        if(BRUSHkeyboard.#isPressed) BRUSHkeyboard.#isPressed = false;
        document.addEventListener("keyup",callback);
    }
}
