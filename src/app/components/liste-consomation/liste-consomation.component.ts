import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Consomation } from 'src/app/models/consomation';
import { mouvement } from 'src/app/models/mouvement';
import { ConsomationService } from 'src/app/services/consomation.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { PartieService } from 'src/app/services/partie.service';
import { ModalPaymentComponent } from '../modal-payment/modal-payment.component';

@Component({
  selector: 'app-liste-consomation',
  templateUrl: './liste-consomation.component.html',
  styleUrls: ['./liste-consomation.component.css']
})
export class ListeConsomationComponent implements OnInit {

 
  Bcons:any;
  

  @Input() listecons :any;
  @Input() libelle: any;
  
  ListepartEtat : any;
    constructor(
      private elementRef: ElementRef,
      private  consomationService:ConsomationService,
      private modalService: NgbModal, 
      private cdr: ChangeDetectorRef,
      private nvpartieService: PartieService,
     ) {
     
          
   }

   
    ngOnInit(): void {
           
      this.consomationService.listDesCons.subscribe(res=>{      
        this.listecons = res;
      
        this.cdr.detectChanges(); 
            
      })
     
  }

    openModalPayement(codepart: number,codetype: number,montant : number) {     
      
      const modalRef = this.modalService.open(ModalPaymentComponent);
      modalRef.componentInstance.codepart = codepart;
      modalRef.componentInstance.type='Consomation';
     modalRef.componentInstance.codetype=codetype;  
     modalRef.componentInstance.montant=montant;   

     modalRef.result.then((result) => {
     
      if (result) { 
        this.AfficherConsPart(codepart);
      /*   this.AfficherPartiesEtat('O'); */
      }
       });
    
     } 
     public AfficherConsPart(codepart: number) {
     
       
/* if (codepart != 0){
      this.consomationService. .FindConsomationByPartie(codepart).subscribe(
        (data) => {this.listecons=data
          this.consomationService.listDesCons.next(this.listecons);
          this.cdr.detectChanges();
        },
        (err) => {
          console.error(err);
        }
      );
    } else 
    this.consomationService.FindConsomationByPartieEtat(codepart,'O').subscribe(
      (data) => {this.listecons=data
        this.consomationService.listDesCons.next(this.listecons);
        this.cdr.detectChanges();
      },
      (err) => {
        console.error(err);
      }
    ); */

    this.consomationService.FindConsomationByPartieEtat(codepart,'O').subscribe(
      (data) => {this.listecons=data
        this.consomationService.listDesCons.next(this.listecons);

        
        this.cdr.detectChanges();
      },
      (err) => {
        console.error(err);
      }
    );
    }
   
    public AfficherPartiesEtat(etat: string) {
      this.nvpartieService.ListePartieEtat(etat).subscribe(
        (data) => {
          this.ListepartEtat = data;
         
          this.nvpartieService.listDesParties.next(this.ListepartEtat);  
          this.cdr.detectChanges();    
        },
        (err) => {
          console.error(err);
        }
      );
    }

   
}
