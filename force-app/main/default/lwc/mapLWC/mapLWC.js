import { LightningElement } from 'lwc';

export default class MapLWC extends LightningElement {

    mapMarkers;

     connectedCallback(){

        this.mapMarkers=[

         {
        location: {
            Street: '1 Market St',
            City: 'San Francisco',
            Country: 'USA',
        },
        title: 'The Landmark Building',
        description:
            'Historic <b>11-story</b> building completed in <i>1916</i>',
    
  
    
        },

    
    
    
    ];



     }


}