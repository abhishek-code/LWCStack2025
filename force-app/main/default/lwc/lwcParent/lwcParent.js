import { LightningElement } from 'lwc';

export default class LwcParent extends LightningElement {

percentage=50;


handleClick(){
console.log('LwcParent->handleClick');

 this.template.querySelector("c-lwc-child-a").refresh();


}



handleChange(event){
console.log('LwcParent->handleChange');

this.percentage=event.target.value;

console.log(`LwcParent->handleChange percentage: ${this.percentage}`);

}



handleChild(event){
console.log('LwcParent->handleChild');
console.log("payload->"+event.detail.name);

}

}