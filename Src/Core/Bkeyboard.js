export class BRUSHkeyboard{
    static #keyPressedList = [];
    static #Pressed = false
    constructor(){
        
    }
    static Init(){
        document.addEventListener("keypress",BRUSHkeyboard.keyMointor);
        document.addEventListener("keydown",BRUSHkeyboard.keyMointor);
        document.addEventListener("keyup",BRUSHkeyboard.keyMointor);
        window.onKeyboardPress = BRUSHkeyboard.onKeyPress;
    }
    static isPressed(){
        return BRUSHkeyboard.#Pressed;
    }
    static keyMointor(event){
        if(event.type === "keydown" && !BRUSHkeyboard.isPressed()) BRUSHkeyboard.#Pressed = true;
        if(event.type === "keyup" && BRUSHkeyboard.isPressed()) BRUSHkeyboard.#Pressed = false;
        BRUSHkeyboard.#keyPressedList.push(event.code);
    }
    static onKeyPress(callback){  
        document.addEventListener("keypress",callback);
    }
    static onKeyDown(callback){
        document.addEventListener("keydown",callback);
    }
    static onKeyUp(callback){   
        document.addEventListener("keyup",callback);
    }
}
