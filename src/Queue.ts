// I custom made my own queue in this case as TypeScript doesn't have built in queue function
// for the sake of this program I limited my queue to deal with only number type
class Queue{
    items:number[] = []
    constructor(){
        this.items= []
    }
    insert(item:number){
        this.items.unshift(item)
    }
    remove(){
        if(this.items.length>0){
            return this.items.shift()
        }else{
            return 
        }
    }
    toString(){
        return this.items
    }
    isEmpty(){
        if(this.items.length ==0){
            return true
        }
    }
}

export default Queue