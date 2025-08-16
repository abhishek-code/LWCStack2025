import { LightningElement } from 'lwc';
import getAccList from '@salesforce/apex/AccController.getAccList';

export default class BindImperativeMethod extends LightningElement {

        accounts;
    error;
    handleClick(){

        getAccountList()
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

