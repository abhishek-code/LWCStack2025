import { LightningElement } from 'lwc';

export default class ComditionalRendering extends LightningElement {

showMe=false;

handleChange(event){
this.showMe=event.target.checked;

}

}