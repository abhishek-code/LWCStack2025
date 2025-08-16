import { LightningElement } from 'lwc';

export default class BindHTMLDynamic extends LightningElement {

myValue="Agentforce";

handleChange(event){

this.myValue=event.target.value;

}

}