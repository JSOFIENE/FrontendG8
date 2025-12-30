import { Component, ElementRef, EventEmitter, HostListener, Input, OnInit,Output  } from '@angular/core';
import { Subscription } from 'rxjs';
import { nv_Partie } from 'src/app/models/nv_partie';
import { PartieService } from 'src/app/services/partie.service';

@Component({
  selector: 'app-liste-parties',
  templateUrl: './liste-parties.component.html',
  styleUrls: ['./liste-parties.component.css'],
 
})


export class ListePartiesComponent implements OnInit {
  private eventsSubscription: Subscription;

  @Output() selectedPartieEvent = new EventEmitter<nv_Partie>();
  
  Bpart:any;
  nbrclick:number =0;
  nbr:number =0;
 
  partieSelected:any; 
  selectedPartie:nv_Partie;
  
  constructor(private elementRef: ElementRef,
    private partieService:PartieService) {
     this.partieService.ListePartie().subscribe(
      data=>{this.Bpart=data
            },err=>{  console.error(err)}
           );
           
   }
   
   recuperationID(p:nv_Partie){
    let name=p.id;
   
  }

   @Output() ligneselected = new EventEmitter<number>();

   
   onKeyUp(ev:KeyboardEvent) {
    
  }


onRowSelect(event:any) {
  this.selectedPartie = event.data;
  this.selectedPartieEvent.emit (this.selectedPartie)

}

onRowUnselect(event:any) {
  this.selectedPartieEvent.emit();
}


   ngOnInit(): void {
    }


}


