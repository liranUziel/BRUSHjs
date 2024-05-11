export class BRUSHshitftStack{
    #StackSize;
    #Stack = [];
    #StackPointer;
    constructor(size = 32){
        this.#StackSize = size;
        this.#StackPointer = -1;
    }
    push(item){
        if(this.#StackPointer < (this.#StackSize - 1)){
            this.#StackPointer++
            this.#Stack[this.#StackPointer] = item;
        }else{
            this.#Stack.shift();
            this.#Stack[this.#StackPointer] = item;
        }  
    }
    pop(){
        if(!this.isEmpty()){
            this.#StackPointer--;
            return  this.#Stack.pop();
        }else{
            throw new Error('Stack is empty');
        }
    }
    isEmpty(){
        return this.#StackPointer < 0;
    }
    peek(){
        return this.#Stack[this.#StackPointer];
    }   
    print(){
        if(this.isEmpty()){
            console.log("[Empty]");
        }else{
            for(let i = this.#StackPointer;i >= 0;i--){
                console.log(`[${i.toString(4)}] ${this.#Stack[i]}`);
            }
        }
    }
    shift(index){
        
    }
}
