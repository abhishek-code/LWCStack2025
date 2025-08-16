({
    myAction : function(component, event, helper) {

        console.log("inside myAction");
        component.find('childLWC').callMe();

    },

     myChildren : function(component, event, helper) {

        console.log('Aura inside myChildren');
         console.log('Aura inside myChildren ->',event.getParam('name'));
        
       // console.log('Aura inside myChildren->' + event.getParam('name') ) ;

    }



})