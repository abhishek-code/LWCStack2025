import { LightningElement } from 'lwc';
import findAccountList from '@salesforce/apex/AccController.findAccList'


export default class BindImperativewithParam extends LightningElement {

    searchKey='';

    accounts;
    error;
    handleChange(event){
        this.searchKey=event.target.value;
    }

    handleClick(){ 
    findAccountList({keyword:this.searchKey})
        .then( (result) => {
            this.accounts=result;
            this.error=undefined;


        })
        .catch( (error) =>{
            this.error=error;
            this.accounts=undefined;
        })

    }


}

