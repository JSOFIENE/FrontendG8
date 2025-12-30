import {Component, ElementRef, OnInit} from '@angular/core';
import { nv_Partie } from 'src/app/models/nv_partie';
import { PartieService } from 'src/app/services/partie.service';


/* export interface PeriodicElement {
  code_type:number;
} */


/**
 * @title Binding event handlers and properties to the table rows.
 */


@Component({
  selector: 'app-tbl-partie',
  templateUrl: './tbl-partie.component.html',
  styleUrls: ['./tbl-partie.component.css']
})


export class TblPartieComponent implements OnInit {

   displayedColumns: string[] = ['id','date_part','code_type','tot_comp','tot_cons','total','compteur'];
  

  clickedRows = new Set<nv_Partie>();  
  dataSource: nv_Partie ;
  Bpart:any;
  //idPartie:number;
  panelOpenState :boolean;
  
  

  

  constructor(private elementRef: ElementRef,
    private partieService:PartieService) {

          
   }
    ngOnInit(): void {
      this.partieService.ListePartie().subscribe(
        data=>{this.Bpart=data
              },err=>{  console.error(err)}
             );
        
            
    }
    
    getDetail(){

      var iterator = this.clickedRows.values();
   
     
    }
}