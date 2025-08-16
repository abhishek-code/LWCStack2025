import { LightningElement, api } from 'lwc';

export default class LwcHelloWorld extends LightningElement {
@api name="Agentforce";

@api 
callMe(){

    console.log('at your service...');
}


handleClick(){
console.log('LwcHelloWorld->handleClick');


const evt = new CustomEvent('fromchild',{
    detail: {
        name:"Hello from LwcHelloWorld"
    }
});
this.dispatchEvent(evt);



}


}