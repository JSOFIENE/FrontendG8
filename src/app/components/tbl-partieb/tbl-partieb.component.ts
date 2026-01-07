import {
  DatePipe,
  getLocaleDateTimeFormat,
  registerLocaleData,
} from '@angular/common';
import {
  Component,
  ElementRef,
  Input,
  OnInit,
  Output,
  EventEmitter,
  ViewChild,
  ChangeDetectorRef,
} from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Observable, takeWhile, tap, timer } from 'rxjs';
import { Compteur } from 'src/app/models/compteur';
import { Consomation } from 'src/app/models/consomation';
import { nv_Partie } from 'src/app/models/nv_partie';
import { Produit } from 'src/app/models/produit';
import { CompteurService } from 'src/app/services/compteur.service';
import { ConsomationService } from 'src/app/services/consomation.service';
import { PartieService } from 'src/app/services/partie.service';
import { ProduitService } from 'src/app/services/produit.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogFactureComponent } from '../dialog-facture/dialog-facture.component';
import { ModalConsoComponent } from '../modal-conso/modal-conso.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalClotureComponent } from '../modal-cloture/modal-cloture.component';
import { ModalPaymentComponent } from '../modal-payment/modal-payment.component';

@Component({
  selector: 'app-tbl-partieb',
  templateUrl: './tbl-partieb.component.html',
  styleUrls: ['./tbl-partieb.component.css'],
})
export class TblPartiebComponent implements OnInit {
  Bpart: any;
  Bprd: any;
  Bcompt: any;
  code_prd: number;
  prix_prd: number;
  idPartie: number;
  selectedPrd = 0;
  prdSelected: any;
  ListepartEtat: any;
  listecomptpart: any;
  listeconspart: any;
  clickedRows = new Set<nv_Partie>();
  selectedPartie = new nv_Partie();
  libelleTab: any;
  ComptEncours = 0;
  counter = 100;
  v_codebox:number=0;

  BTotCompt: any;
  compteur: Compteur = new Compteur();
  comptchange: Compteur = new Compteur();
  compteurForm = this.fb.group({
    code_comp: [''],
    heure_deb: ['', Validators.required],
  });

  comnsomation: Consomation = new Consomation();
  consomationForm = this.fbcons.group({
    codepart: [''],
    id_name_prd: ['', Validators.required],
    prix_prd: [''],

    qte_cons: ['', Validators.required],
    etat: ['O'],
  });
  pipe = new DatePipe('en-US');
  datelocal = Date.now();
  today: number = Date.now();
  @Input() parentData: any;
  afficherDetail = false;
  @Output() parentDataChange = new EventEmitter<string>();
  @Output() newItemEvent = new EventEmitter<string>();
  //dialog: MatDialog;

  private modalRef: any;
  click: boolean = false;
  partie: any;

  currentTime: number = 0;
  intervalId: any;

  timer: any;

  parentDatatimmer='aaa';
  constructor(
    private elementRef: ElementRef,
    private partieService: PartieService,
    private fb: FormBuilder,
    private fbcons: FormBuilder,
    private compteurService: CompteurService,
    private produitService: ProduitService,
    private consomationService: ConsomationService,
    private modalService: NgbModal,
    private cdr: ChangeDetectorRef,
    private nvpartieService: PartieService
  ) {
    this.produitService.ListeProduit().subscribe(
      (data) => {
        this.Bprd = data;
      },
      (err) => {
        console.error(err);
      }
    );
  }

  openModalConso(codepart: number, libelle_tab: string) {
    const modalRef = this.modalService.open(ModalConsoComponent);
    modalRef.componentInstance.codepart = codepart;
    modalRef.componentInstance.libelle_tab = libelle_tab;

    modalRef.componentInstance.passEntry.subscribe((receivedEntry: any) => {
      
    });

    modalRef.result.then((result) => {
      if (result) {
       
        /* this.AfficherParties();
        this.AfficherConsPart(codepart);
        this.AfficherComptPart(codepart); */
      }
    });
  }

  openModalPayement(codepart: number, type_part: number, montant: number, payee: number) {
    const modalRef = this.modalService.open(ModalPaymentComponent);

    modalRef.componentInstance.codepart = codepart;
    modalRef.componentInstance.type = type_part;
    modalRef.componentInstance.codetype = codepart;
    modalRef.componentInstance.montant = montant;
    modalRef.componentInstance.payee = payee;
   
    modalRef.result.then((result) => {
      if (result) {
        this.libelleTab='';
      } else {
        this.afficherDetail = false;
      }
    });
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

  refrechParent() {
    this.parentDataChange.emit('O');
  }

  changeFromChild(): any {
   
    return this.parentData;
  }

  ngOnInit(): void {
    
    this.nvpartieService.listDesParties.subscribe(res=>{
      if (res) {
       console.log("this.parentDataaaaa",this.parentData)
        this.parentData = res;
        if (this.parentData?.length == 0){
          this.libelleTab='';
        }
           
        this.cdr.detectChanges()
      }
    })
    /* 
      timer(1000, 1000) //Initial delay 1 seconds and interval countdown also 1 second
      .pipe(
        takeWhile(() => this.counter > 0),
        tap(() => this.counter--)
      )
      .subscribe(() => {
        this.AfficherTotCompt(this.Bcompt.id)
      });
 

    this.AfficherParties();*/
  }

  ngOnDestroy() {
    // Assurez-vous de nettoyer le minuteur lorsque le composant est détruit
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }



  public ArrterCompteur(codepart: number) {
    this.idPartie = 0;
    return this.compteurService.FindComptOuvPartie(codepart).subscribe(
      (data) => {
        this.Bcompt = data;
     

        if (this.Bcompt) {
                  
          this.ArrCompt(this.Bcompt.id, codepart,this.Bcompt.code_tab,this.Bcompt.entrainement,this.v_codebox);
         }

      },
      (err) => {
        console.error(err);
      }
    );
  }

  public ArrterCompteurP(codepart: number) {
    this.idPartie = 0;
    return this.compteurService.FindComptOuvPartie(codepart).subscribe(
      (data) => {
        this.Bcompt = data;
       if (this.Bcompt) {
          this.compteurService.ArretComptP(this.Bcompt.id).subscribe(
            (data) => {
              this.nvpartieService.MAjStatPartie(codepart, 0).subscribe(
                (data) => {
                  /* this.AfficherParties();
                  this.AfficherComptPart(codepart);
                  this.AfficherConsPart(codepart); */
                },
                (err) => {
                  console.error(err);
                }
              );
            },
            (err) => {
              console.error(err);
            }
          );
          this.click = !this.click;
        }
      },
      (err) => {
        console.error(err);
      }
    );
  }

  ArrCompt(id: number, codepart: number, code_tab: number,ent:number,codebox:number) {
    return this.compteurService.ArretComptB(id).subscribe(
      (data) => {
        this.Bcompt = data;
        this.MajSatutPartie(codepart, 0);
        this.AfficherComptPart(codepart);
        
        /* this.AfficherParties();
        
        this.AfficherConsPart(codepart); */
        if (codebox !=0){
        this.AjouterCompteur(codepart,code_tab,ent,this.Bpart.tv_table)   ; 
      }
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public MajTotCompteur(id: number) {
    
    return this.compteurService.MAjTotalCompt(id).subscribe(
      (data) => {},
      (err) => {
        console.error(err);
      }
    );
  }

  public MajConsPartie(id: number) {
    return this.partieService.MAjTotConsPartie(id).subscribe(
      (data) => {
       
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public MajSatutPartie(id: number, test_comp: number) {
    return this.partieService.MAjStatPartie(id, test_comp).subscribe(
      (data) => {
        this.AfficherPartiesEtat('O');
       
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public MajetatPartie(id: number, etat: string) {
    return this.partieService.MAjEtatPartie(id, etat).subscribe(
      (data) => {},
      (err) => {
        console.error(err);
      }
    );
  }

  public AjouterCompteur(id: number, code_type: number,ent:number,tv_table:number) {
   
    this.idPartie = 0;
    this.compteur.codepart = id;
    this.compteur.code_tab = code_type;
    this.compteur.etat = 'O';
    this.compteur.total_comp=0;
    this.compteur.duree=0;
    this.compteur.entrainement=ent;
    this.compteur.tv_table=tv_table;
    return this.compteurService.CreateCompteur(this.compteur).subscribe(
      (data) => {
        this.Bcompt = data;
        if (this.Bcompt) {
          if (this.MajSatutPartie(id, 1)) {
           /*  this.AfficherParties();
            this.AfficherComptPart(id);
            this.AfficherConsPart(id); */
          }
        }
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public AjouterCompteurP(id: number, code_type: number) {
    this.idPartie = 0;
    this.compteur.codepart = id;
    this.compteur.code_tab = code_type;
    this.compteur.etat = 'O';
  
    return this.compteurService.CreateCompteur(this.compteur).subscribe(
      (data) => {
        this.Bcompt = data;

        this.compteurService.ArretComptP(this.Bcompt.id).subscribe(
          (data) => {
            this.nvpartieService
              .MAjStatPartie(this.Bcompt.codepart, 0)
              .subscribe(
                (data) => {
                  this.AfficherPartiesEtat('O');
                  this.AfficherComptPart(this.Bcompt.codepart);
                  this.AfficherConsPart(this.Bcompt.codepart);
                },
                (err) => {
                  console.error(err);
                }
              );
          },
          (err) => {
            console.error(err);
          }
        );
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public AfficherTotComptB(codepart: number) {
    return this.compteurService.FindComptOuvPartie(codepart).subscribe(
      (data) => {
        this.Bcompt = data;

        if (this.Bcompt) {
          this.compteurService.AvoirTotComptB(this.Bcompt.id).subscribe(
            (data) => {
              this.BTotCompt = data;

              this.ComptEncours = this.BTotCompt;

              this.cdr.detectChanges();
            },
            (err) => {
              console.error(err);
            }
          );
        }
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public AfficherTotComptP(codepart: number) {
    return this.compteurService.FindComptOuvPartie(codepart).subscribe(
      (data) => {
        this.Bcompt = data;

        if (this.Bcompt) {
          this.compteurService.AvoirTotComptP(this.Bcompt).subscribe(
            (data) => {
              this.BTotCompt = data;

              this.ComptEncours = this.BTotCompt;

              this.cdr.detectChanges();
            },
            (err) => {
              console.error(err);
            }
          );
        }
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public MajTotConsomation(id: number) {
    return this.consomationService.MAjTotalCons(id).subscribe(
      (data) => {
        //location.reload();
        this.MajConsPartie(id);
      },
      (err) => {
        console.error(err);
      }
    );
  }

  effacer() {
    this.consomationForm.reset();
  }

  getDetail(id: number) {
    this.idPartie = id;
  }

  public AfficherComptPart(codepart: number) {

    this.compteurService.FindCompteurByPartie(codepart).subscribe(
      (data) => {
        this.listecomptpart = data;
    
        /* this.libelleTab = this.parentData.libelle_tab; */
        this.compteurService.listDescompt.next(this.listecomptpart);
        this.cdr.detectChanges();
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public AfficherConsPart(codepart: number) {
    return this.consomationService.FindConsomationByPartie(codepart).subscribe(
      (data) => {
        this.listeconspart = data;
      },
      (err) => {
        console.error(err);
      }
    );
  }



}



function DialogElementsExampleDialog(DialogElementsExampleDialog: any) {
  throw new Error('Function not implemented.');
}
function tv_table(codepart: number, code_tab: number, ent: number, tv_table: any) {
  throw new Error('Function not implemented.');
}

