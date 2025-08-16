import { LightningElement ,api, wire} from 'lwc';
import { getRecord ,getFieldValue} from 'lightning/uiRecordApi';



export default class WireWithFunction extends LightningElement {

    @api recordId;
    accounts;
    error;

    @wire(getRecord, {recordId:'$recordId', fields:['Account.Name'] })
    wiredAccont( {error, data}){
            if(data){
            console.log('getting data from wire function');
            this.accounts=data;
            }else if(error){
                this.error=error;
                console.log('getting error from wire function'+error.body.message);
            }

    }
}