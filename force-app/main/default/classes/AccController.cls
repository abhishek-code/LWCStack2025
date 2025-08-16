public with sharing class AccController {
    public AccController() {

    }

@AuraEnabled(cacheable=true) 
public static List<Account> getAccList(){

 return [SELECT Id,Name , Phone from Account LIMIT 10];

}

@AuraEnabled
public static List<Account> findAccList(String keyword){
String key='%'+keyword+'%';

return [SELECT Id,Name , Phone from Account where name like:key LIMIT 10];



}

}