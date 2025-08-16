import { LightningElement , api} from 'lwc';

export default class LwcChildA extends LightningElement {


@api name="child1";

counter=0;
myDate= new Date();

@api percentage=0;

@api
refresh(){
console.log('LwcChildA->refresh');

this.counter= this.counter+1;
this.myDate = new Date();
console.log(`before returning->count: ${this.counter} ::myDate: ${this.myDate}`);

}

get myStyle(){

return `background-color:yellow; min-height:50px; width:${this.percentage}%; min-width=20px; border:1px solid black;`;

}


handleClick(){

    console.log("lwcChildA->handleClick");
    const evt = new CustomEvent('informparent',{
        detail:{
            name:"AgentforceBaby"
        }
    });
    this.dispatchEvent(evt);
}



}