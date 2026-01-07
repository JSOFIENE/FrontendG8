import { DatePipe, getLocaleFirstDayOfWeek } from '@angular/common';

import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { TitleStrategy } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { AutocompletePipe } from 'src/app/autocomplete.pipe';
import { Membre } from 'src/app/models/membre';
import { mouvement } from 'src/app/models/mouvement';
import { nv_Partie } from 'src/app/models/nv_partie';

import { CompteurService } from 'src/app/services/compteur.service';
import { ConsomationService } from 'src/app/services/consomation.service';
import { MembreService } from 'src/app/services/membre.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { PartieService } from 'src/app/services/partie.service';
import { StorageService } from 'src/app/services/storage.service';
import { ModalRechargeComponent } from '../modal-recharge/modal-recharge.component';
import { NvPartieComponent } from '../nv-partie/nv-partie.component';

@Component({
  selector: 'app-modal-payment',
  templateUrl: './modal-payment.component.html',
  styleUrls: ['./modal-payment.component.css'],
  providers: [DatePipe],
})
export class ModalPaymentComponent {
  /* payementForm = this.fbpayement.group({
    codepart: [''],
    type: [''],
    codetype: [''],
    mnt_pay: [''],
    montant: [''],
    membres: this.fbpayement.array([]),
    mode_payment: [''],
  }); */

  selected?: string;
  @Input() public codepart: any;
  @Input() public type: any;
  @Input() public codetype: any;
  @Input() public montant: any;
  
 

  @Output() passEntryp: EventEmitter<any> = new EventEmitter();
  Bpart: any;
  Totpayement: number;
  tot_partie: number;
  Bmemb: any;
  soldeMembre: number;
  rechargeMembre: number;
  nomMembre: string;
  selectedMemb = 0;
  typeMembre = '';
  Totchecked = true;
  Comptchecked = false;
  Conschecked = false;
  especeCheked = false;
  memberCheked = false;
  Cloturer = false;

  membSelected: any;

  codemembSelected: any;
  idMembre: number;
  mvt: mouvement = new mouvement();
  mvt2: mouvement = new mouvement();
  partie: any;

  idmmm: any;
  user: any;
  userId: number = 0;
  dateses: any;

  stateCtrl = new UntypedFormControl();
  tt: any;
  idMemb: '';
  cons: string = '';
  montanTot: number = 0;
  montantCons: number = 0;
  montantCompt: number = 0;
  Entrainement: boolean =false;
  tv_table: boolean =false;
  DemiTcheked = 0;

  idMemb2: '';
  idMembre2: number;
  membSelected2: any;
  Bmemb2: any;
  soldeMembre2: number;
  rechargeMembre2: number;
  nomMembre2: string;
  selectedMemb2 = 0;
  typeMembre2 = '';
  value: string;
  ListepartEtat: any;
  listecompt: any;
  listecons: any;
  payee: number;
  constructor(
    private fbpayement: FormBuilder,
    public activeModal: NgbActiveModal,
    private membreService: MembreService,
    private cdr: ChangeDetectorRef,
    private mouvementService: MouvementService,
    private compteurService: CompteurService,
    private consomationService: ConsomationService,
    private nvpartieService: PartieService,
    private membreSevice: MembreService,
    private modalService: NgbModal,
    private storageService: StorageService,
    public datePipe: DatePipe
  ) {}

  openModalRecharge(Membre: any) {
    const modalRef = this.modalService.open(ModalRechargeComponent);
    modalRef.componentInstance.Membre = Membre;

    modalRef.result.then((result) => {
      this.soldeMembre = result.solde;
      this.rechargeMembre = result.recharge;
      this.cdr.detectChanges();
    });
  }

  openModalRecharge2(Membre: any) {
    const modalRef = this.modalService.open(ModalRechargeComponent);
    modalRef.componentInstance.Membre = Membre;

    modalRef.result.then((result) => {
      this.soldeMembre2 = result.solde;
      this.rechargeMembre2 = result.recharge;
      this.cdr.detectChanges();
    });
  }

  ngOnInit(): void {



    if (this.type == 'Compteur') {
      this.montantCompt = this.montant;
      
            
    }
    if (this.type == 'Consomation') {
      this.montantCons = this.montant;
    }
    let uss = this.storageService.currentUser;
    let ses = this.storageService.currentSession;

    this.userId = uss.id;
    this.dateses = ses.dateses;

    
    if (this.codepart != 0) {
      this.nvpartieService.FindPartieById(this.codepart).subscribe(
        (data) => {
          this.Bpart = data;
          console.log("data bpart ",this.Bpart);
          if (this.type == 'Billard' || this.type == 'PlayStation') {

            this.montanTot = this.Bpart.tot_compteur + this.Bpart.tot_conso;
            this.montantCons = this.Bpart.tot_conso;
            this.montantCompt = this.Bpart.tot_compteur;
            this.Entrainement=this.Bpart.Entrainement;
            this.tv_table=this.Bpart.tv_table;   
          }
        },
        (err) => {
          console.error(err);
        }
      );
    }
    if (this.payee == 1) {
      console.log("modalpayment payee",this.payee);
      this.mvt.code_partie = this.codepart;
      this.mvt.nature = this.type;
      this.mvt.code_nature = this.codetype;
      this.mvt.sens = 'C';
      this.mvt.montant = this.montant;
  
      this.mvt.code_membre = 0;
      this.mvt.solde = 0;
      this.mvt.matricule = this.userId.toString();
  
      this.AjouterMouvement(this.mvt, this.mvt.code_membre);
  
      // ✅ fermer immédiatement le modal
      this.passBack();
  
      return; // ⛔ STOP TOUT LE RESTE
    }
    this.membreService.ListeMembre().subscribe(
      (data) => {
        this.Bmemb = data;
      },
      (err) => {
        console.error(err);
      }
    );
  }

  checkMember(id: any) {
    if ( this.Entrainement ==null){ this.Entrainement=false}
    if ( this.tv_table ==null){ this.tv_table=false}
    this.membreService
      .MajSoldeMembre(
       
        id,
        'D',

        this.montant,
        this.montantCons,
        this.Entrainement,
        this.tv_table

      )
      .subscribe(
        (data) => {},
        (err) => {
          console.error(err);
        }
      );
    
    this.passBack();
  }

  onSubmit() {

   

    this.mvt.code_partie = this.codepart;
    this.mvt.nature = this.type;
    this.mvt.code_nature = this.codetype;
    this.mvt.sens = 'C';
    this.mvt.montant = this.montant;
    
    
console.log("this.especeCheked aaaaa",this.especeCheked);


    if (this.especeCheked) {
      
      this.mvt.code_membre = 0;
      this.mvt.solde = 0;

      this.mvt.matricule = this.userId.toString();
      this.AjouterMouvement(this.mvt, this.mvt.code_membre);
    } else {
      console.log("this.especeCheked non",this.especeCheked);
      console.log("this.idMembre ",this.idMembre);
      if (this.idMembre != null) {

      
        this.mvt.code_membre = this.idMembre;
        

     


        console.log("carte cheked",this.Entrainement);
        if (this.typeMembre != 'A' && this.idMembre != 0) {
          console.log("this.typeMembre ",this.typeMembre);
          this.mvt.solde = this.soldeMembre - this.montant;
        }

        if (this.typeMembre == 'A') {
          this.mvt.sens = 'G';
         
        }
        if (
          (this.typeMembre == '' || this.typeMembre == null) &&
          this.idMembre != 0
        ) {
          this.mvt.sens = 'M';
          this.mvt.matricule = this.userId.toString();
        
        }
        this.AjouterMouvement(this.mvt, this.idMembre);
        
      }
      if (this.idMembre2 != null) {
        this.mvt2.code_partie = this.codepart;
        this.mvt2.nature = this.type;
        this.mvt2.code_nature = this.codetype;
        this.mvt2.sens = 'C';
        this.mvt2.montant = this.montant;

        this.mvt2.code_membre = this.idMembre2;
        if (this.idMembre2 != 0 && this.typeMembre2 != 'A') {
          this.mvt2.solde = this.soldeMembre2 - this.montant;
        }

        if (this.typeMembre2 == 'A') {
          this.mvt2.sens = 'G';
        }
        if (
          this.idMembre2 != 0 &&
          (this.typeMembre2 == '' || this.typeMembre2 == null)
        ) {
          this.mvt2.sens = 'M';
          this.mvt2.matricule = this.userId.toString();
          this.AjouterMouvement(this.mvt2, this.idMembre2);
        }
        
      }
    }
    this.passBack();
  }

  AjouterMouvement(mvt: mouvement, id: any) {

   
    this.Cloturer = false;

    this.nvpartieService.FindPartieById(this.codepart).subscribe(
      (data) => {
        this.Bpart = data;

        if (this.type == 'Billard' || this.type == 'PlayStation') {
          this.montantCons = +this.Bpart.tot_conso;
          this.montantCompt = +this.Bpart.tot_compteur;
         
          
        }
      },
      (err) => {
        console.error(err);
      }
    );

    /*     if (this.DemiTcheked == 1) {
      this.mouvementService.CreateMouvement(this.mvt2).subscribe(
        (data) => {},
        (err) => {
          console.error(err);
        }
      );
    } */

    this.mouvementService.CreateMouvement(mvt).subscribe(
      (data) => {
        if (this.type == 'Billard' || this.type == 'PlayStation') {
          if (this.Totchecked == true) {
            if (this.Bpart.tot_compteur > 0) {
              this.compteurService.PayementComptPart(this.codepart).subscribe(
                (data) => {
                  this.nvpartieService
                    .MAjTotCompPartie(this.codepart)
                    .subscribe(
                      (data) => {
                        this.AfficherPartiesEtat('O');
                        this.AfficherComptPart(this.codepart);
                        this.AfficherConsPart(this.codepart);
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
            if (this.Bpart.tot_conso > 0) {
              this.consomationService.PayementConsPart(this.codepart).subscribe(
                (data) => {
                  this.nvpartieService
                    .MAjTotConsPartie(this.codepart)
                    .subscribe(
                      (data) => {
                        this.AfficherPartiesEtat('O');
                        this.AfficherComptPart(this.codepart);
                        this.AfficherConsPart(this.codepart);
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
          }

          if (this.Comptchecked == true) {
            this.compteurService.PayementComptPart(this.codepart).subscribe(
              (data) => {
                this.nvpartieService.MAjTotCompPartie(this.codepart).subscribe(
                  (data) => {
                    this.AfficherPartiesEtat('O');
                    this.AfficherComptPart(this.codepart);
                    this.AfficherConsPart(this.codepart);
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

          if (this.Conschecked == true) {
            this.consomationService.PayementConsPart(this.codepart).subscribe(
              (data) => {
                this.nvpartieService.MAjTotConsPartie(this.codepart).subscribe(
                  (data) => {
                    this.AfficherPartiesEtat('O');
                    this.AfficherComptPart(this.codepart);
                    this.AfficherConsPart(this.codepart);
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
        }

        if (this.type == 'Compteur') {
          this.compteurService.PayementCompt(this.codetype).subscribe(
            (data) => {
              this.nvpartieService.MAjTotCompPartie(this.codepart).subscribe(
                (data) => {
                  this.AfficherPartiesEtat('O');
                  this.AfficherComptPart(this.codepart);
                  this.AfficherConsPart(this.codepart);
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

        if (this.type == 'Consomation') {
          console.log("PParti",this.codepart);
          this.consomationService.PayementCons(this.codetype).subscribe(
            (data) => {
              if (this.codepart != 0) {
                this.nvpartieService.MAjTotConsPartie(this.codepart).subscribe(
                  (data) => {
                    this.AfficherPartiesEtat('O');
                    this.AfficherComptPart(this.codepart);
                    this.AfficherConsPart(this.codepart);
                  },
                  (err) => {
                    console.error(err);
                  }
                );
              }
              this.AfficherComptPart(this.codepart);
              this.AfficherConsPart(this.codepart);
            },
            (err) => {
              console.error(err);
            }
          );
        }
        if (id != 0) {
          this.checkMember(id);
        }
        this.AfficherPartiesEtat('O');
      },
      (err) => {
        console.error(err);
      }
    );

    return this.Cloturer;
  }

  passBack() {
    this.passEntryp.emit(this.codetype);
    this.activeModal.close(this.codetype);
  }

  MontantSelected(value: any, type: string) {
    this.montant = value;

    if (type == 'Total') {
      this.Totchecked = true;
      this.Comptchecked = false;
      this.Conschecked = false;
    }
    if (type == 'Compteur') {
      this.Totchecked = false;
      this.Comptchecked = true;
      this.Conschecked = false;
    }
    if (type == 'Consomation') {
      this.Totchecked = false;
      this.Comptchecked = false;
      this.Conschecked = true;
    }
  }

  mbrCardSelected() {
    this.memberCheked = true;
    this.especeCheked = false;
    this.selectedMemb = 0;
    this.selectedMemb2 = 0;
    this.cdr.detectChanges();
  }
  EspeceSelected() {
    this.memberCheked = false;
    this.selectedMemb = 0;
    this.especeCheked = true;
    this.DemiTcheked = 0;
    this.selectedMemb2 = 0;
    /*  this.Totchecked = true; */
    this.idMembre2 = 0;
    /*  this.montant = this.montantCompt + this.montantCons; */
  }

  TestCloturerPartie(codepart: number) {
    this.nvpartieService.FindPartieById(codepart).subscribe(
      (data) => {
        this.partie = data;

        if (
          this.partie.tot_compteur == 0 &&
          this.partie.tot_conso == 0 &&
          this.partie.test_comp != 1
        ) {
          this.Cloturer = true;

          this.nvpartieService.MAjEtatPartie(this.codepart, 'C').subscribe(
            (data) => {},
            (err) => {
              console.error(err);
            }
          );
        } else {
          this.Cloturer = false;
        }
      },
      (err) => {
        console.error(err);
      }
    );
  }

  onOptionsSelected() {
    if (this.idMemb != null && this.idMemb != '') {
      this.selectedMemb = 1;
      this.membreSevice.FindMembreById(this.idMemb).subscribe(
        (data) => {
          this.membSelected = data;

          this.soldeMembre = this.membSelected.solde;
          this.idMembre = this.membSelected.id;
          this.typeMembre = this.membSelected.type;
          this.nomMembre = this.membSelected.nom;
          this.rechargeMembre = this.membSelected.recharge;
          this.Entrainement=this.Bpart.entrainement;
          this.tv_table =this.Bpart.tv_table;
        },
        (err) => {
          console.error(err);
        }
      );
    } else {
      this.selectedMemb = 0;
      this.membSelected = 0;
      this.typeMembre = '';
    }
  }
  DemiTSelected() {
    if (this.DemiTcheked == 0) {
      this.montant = this.montant / 2;
      this.DemiTcheked = 1;
    } else if (this.DemiTcheked == 1) {
      /*  this.Totchecked = true; */
      this.DemiTcheked = 0;
      if (this.type == 'Compteur') {
        this.montant = this.montant * 2;
      } /* else {
        this.montant = this.montantCompt + this.montantCons;
      } */
    }

  }

  onOptionsSelected2() {
    if (this.idMemb2 != null && this.idMemb2 != '') {
      this.selectedMemb2 = 1;
      this.membreSevice.FindMembreById(this.idMemb2).subscribe(
        (data) => {
          this.membSelected2 = data;

          this.soldeMembre2 = this.membSelected2.solde;
          this.idMembre2 = this.membSelected2.id;
          this.typeMembre2 = this.membSelected2.type;
          this.nomMembre2 = this.membSelected2.nom;
          this.rechargeMembre2 = this.membSelected2.recharge;
        },
        (err) => {
          console.error(err);
        }
      );
    } else {
      this.selectedMemb2 = 0;
      this.membSelected2 = 0;
      this.typeMembre2 = '';
    }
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

  public AfficherComptPart(codepart: number) {
    this.nvpartieService.FindPartieById(codepart).subscribe(
      (data) => {
        this.partie = data;
        if (this.partie.etat == 'C') {
          this.compteurService.listDescompt.next(null);
        } else {
          this.compteurService.FindCompteurByPartie(codepart).subscribe(
            (data) => {
              this.listecompt = data;
              this.compteurService.listDescompt.next(this.listecompt);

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

  public AfficherConsPart(codepart: number) {
    if (codepart != 0) {
      this.nvpartieService.FindPartieById(codepart).subscribe(
        (data) => {
          this.partie = data;
          if (this.partie.etat == 'C') {
            this.consomationService.listDesCons.next(null);
          } else {
            this.consomationService.FindConsomationByPartie(codepart).subscribe(
              (data) => {
                this.listecons = data;
                this.consomationService.listDesCons.next(this.listecons);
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
    if (codepart == 0)
      this.consomationService
        .FindConsomationByPartieEtat(codepart, 'O')
        .subscribe(
          (data) => {
            this.listecons = data;
            this.consomationService.listDesCons.next(this.listecons);
            this.cdr.detectChanges();
          },
          (err) => {
            console.error(err);
          }
        );
  }
}
