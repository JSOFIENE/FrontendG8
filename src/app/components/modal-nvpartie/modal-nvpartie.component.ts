import { ChangeDetectorRef, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RouterTestingHarness } from '@angular/router/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Compteur } from 'src/app/models/compteur';
import { nv_Partie } from 'src/app/models/nv_partie';
import { CompteurService } from 'src/app/services/compteur.service';
import { ConsomationService } from 'src/app/services/consomation.service';
import { PartieService } from 'src/app/services/partie.service';
import { PsService } from 'src/app/services/ps.service';
import { TableService } from 'src/app/services/table.service';

@Component({
  selector: 'app-modal-nvpartie',
  templateUrl: './modal-nvpartie.component.html',
  styleUrls: ['./modal-nvpartie.component.css']
})
export class ModalNvpartieComponent {
  @ViewChild('monChoix') monChoix: ElementRef;
  nv_partie: nv_Partie = new nv_Partie();
 
 
  Btable: any;
  Bps:any;
  selectedId : '';
  @Input() public type: any;
 
  compteur: Compteur = new Compteur();
  ComptpsCheked = 0;
  Entcheked :number;
  AlrMntcheked :number = 0;
  Payecheked: number=0;
  nv_compteur: any;
  id:any;
  selectedTab : any;
  test_comp:any;
  partie:any;
  AlerteMontant:any ;
  tabSelected:any;
  designation:any;
  ListepartEtat:any;
  tv_table : any;

  constructor(
    private nvpartieService: PartieService,
    private fb: FormBuilder,
    private consomationService: ConsomationService,
    public activeModal: NgbActiveModal,
    private partieService: PartieService,
    private tableService: TableService,
    private psService: PsService,
    private compteurService: CompteurService,
    private cdr: ChangeDetectorRef,
  ) {
    
    this.tableService.ListeTable().subscribe(
      (data) => {
        this.Btable = data;
      },
      (err) => {
        console.error(err);
      }
    );

    this.psService.ListePs().subscribe(
      (data) => {
        this.Bps = data;
      },
      (err) => {
        console.error(err);
      }
    );
    
  }

  onOptionsSelected() {
 
    if (this.selectedId != null && this.selectedId != '') {
    if (this.type=='Billard'){
      this.tableService.FindTabById(this.selectedId).subscribe(
        (data) => {
          this.selectedTab = data;
          this.designation = this.selectedTab.name;
          this.tv_table =this.selectedTab.tv_table;
         },
        (err) => {
          console.error(err);
        }
      );
    }else if  (this.type=='PlayStation'){
      this.psService.FindPsById(this.selectedId).subscribe(
        (data) => {
          this.selectedTab = data;
          this.designation = this.selectedTab.name;
          this.tv_table =this.selectedTab.tv_table;
         },
        (err) => {
          console.error(err);
        }
      );
    }
    
    
    
  }else {
    this.selectedId = '';
    this.designation = '';
    this.tv_table = '';
  }
  }

  AjouterNV_Partie(type:string) {
    this.nv_partie.test_comp=0;  
    this.nv_partie.type_part=type;
    this.nv_partie.etat='O';
    this.nv_partie.code_type= Number(this.selectedId);
    if (this.type=='Billard'){
   
    this.nv_partie.test_comp=1;
    if (this.Entcheked){
      this.nv_partie.entrainement = 1;
    }
    if (this.tv_table){
      this.nv_partie.tv_table = 1;
      this.compteur.tv_table = 1;
    }
     this.nv_partie.alerte_mnt= this.AlerteMontant;

     if (this.Payecheked){
      this.nv_partie.payee = 1;
    }

    } 
    
    return this.nvpartieService.CreatePartie(this.nv_partie).subscribe(
      (data) => {
        this.partie = data;
       this.AfficherPartiesEtat('O');
        this.AjouterCompteur();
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

  

   AjouterCompteur() {

    this.compteur.codepart = this.partie.id;
    this.compteur.code_tab = this.partie.code_type;
    this.compteur.etat = 'O';
    if (this.Entcheked){
    this.compteur.entrainement = 1;
  }

  if (this.tv_table){
    this.nv_partie.tv_table = 1;
    this.compteur.tv_table = 1;
  }

 
  this.compteur.alertemontant=this.AlerteMontant;
      this.compteur.duree=0;
    return this.compteurService.CreateCompteur(this.compteur).subscribe(
      (data) => {
        this.nv_compteur=data;
       
        
        if (this.nv_partie.type_part =="PlayStation" &&  this.ComptpsCheked !=1){
        this.compteurService.ArretComptP(this.nv_compteur.id).subscribe(
          (data) => {
            this.nvpartieService.MAjStatPartie(this.nv_compteur.codepart, 0).subscribe(
              (data) => { 
                 this.AfficherPartiesEtat('O');
               
                
              },
          (err) => { 
            console.error(err);
          }
        );
                     },
          (err) => {
            console.error(err);
          }
        );}
       /*  this.AfficherPartiesEtat('O'); */
      },
      (err) => {
        console.error(err);
      }
    );
  }



  ngOnInit(): void {
    
    this.compteurService.listDescompt.next(null);
    this.consomationService.listDesCons.next(null);
    this.cdr.detectChanges();
  }

  passBack() {
    this.activeModal.close();
  }

  onSubmit() {
     this.AjouterNV_Partie(this.type); 
    this.effacer();
    this.passBack();
  }
  effacer() {
    this.Entcheked=0;
    this.AlrMntcheked=0;
    this.ComptpsCheked = 0;
    this.Payecheked=0;
  
  }
}
