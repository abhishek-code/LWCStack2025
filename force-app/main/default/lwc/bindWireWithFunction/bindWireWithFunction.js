
import { LightningElement ,wire} from 'lwc';
import getAccList from '@salesforce/apex/AccController.getAccList';

export default class BindWireWithFunction extends LightningElement {

accounts;
error;

 @wire(getAccList)
 wiredAccounts({error,data}){

      if(data){
            console.log('getting data from wire function');
            this.accounts=data;
            this.error=undefined;
            }else if(error){
                this.error=error;
                this.accounts=undefined;
                console.log('getting error from wire function'+error.body.message);
            }



 }

}