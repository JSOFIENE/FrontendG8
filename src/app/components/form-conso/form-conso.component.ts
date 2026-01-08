import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Consomation } from 'src/app/models/consomation';
import { mouvement } from 'src/app/models/mouvement';
import { mvtstock } from 'src/app/models/mvtstock';
import { Produit } from 'src/app/models/produit';
import { ConsomationService } from 'src/app/services/consomation.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { MvtStockService } from 'src/app/services/mvt-stock.service';
import { ProduitService } from 'src/app/services/produit.service';
import { StorageService } from 'src/app/services/storage.service';
import { ModalPaymentComponent } from '../modal-payment/modal-payment.component';

@Component({
  selector: 'app-form-conso',
  templateUrl: './form-conso.component.html',
  styleUrls: ['./form-conso.component.css']
})
export class FormConsoComponent {
  listecons:any;
  Bcons: any;
  mvts: mvtstock = new mvtstock();
  comnsomation: Consomation = new Consomation();
  prix_prd: number;
  prdSelected: any;
  selectedPrd = 0;
  payedChecked: boolean = false;
  payee:number=0;
  Bprd: any;
  client:string;
  consomationForm = this.fbcons.group({
    codepart: [''],
    id_name_prd: ['', Validators.required],
    prix_prd: [''],
    qte_cons: ['1', Validators.required],
    etat: ['O'],
    payee: ['1'],
    client: [''],
  });
  mvt: mouvement =new mouvement;
  userId: number = 0;
  dateses: any;
  constructor(
    
    private produitService: ProduitService,
    private fbcons: FormBuilder,
    private consomationService: ConsomationService,
    private mvtstockService: MvtStockService,
    private cdr: ChangeDetectorRef,
    private mouvementService: MouvementService,
    private storageService: StorageService,
    private modalService: NgbModal,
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

  
  ngOnInit(): void {
    let uss = this.storageService.currentUser;
    let ses = this.storageService.currentSession;

    this.userId = uss.id;
    this.dateses = ses.dateses;
    this.AfficherConsEtat('O');
   
    
  }


  public AfficherConsEtat(etat: string) {
  
  
  
    return this.consomationService.FindConsomationByPartieEtat(0,etat).subscribe(
      (data) => {
        this.listecons = data;
  
              
      },
      (err) => {
        console.error(err);
      }
    );
  } 
  public ChoixProduit(idprd: number) {
    return this.produitService.FindProduitById(idprd).subscribe(
      (data) => {
        this.prdSelected = data;
        
      },
      (err) => {
        console.error(err);
      }
    );
  }

  valider() {
    console.log("openModalPayementeeee1111111",this.payedChecked);
    if (this.payedChecked){
    this.payee=1;
    }
    this.AjoutConsomation(this.prdSelected);
   
    this.effacer();
   
  }


  openModalPayement(
    codepart: number,
    type_part: number,
    montant: number,
    payee: number
  ): Promise<any> {
    const modalRef = this.modalService.open(ModalPaymentComponent);
      modalRef.componentInstance.codepart = 0;
    modalRef.componentInstance.type = "Consomation";
    modalRef.componentInstance.codetype = codepart;
    modalRef.componentInstance.montant = montant;
    modalRef.componentInstance.payee = payee;
    this.consomationService.refreshCount('O');
    return modalRef.result; // ✅ TRÈS IMPORTANT
  }


  public AjoutConsomation(prd: Produit) {
    console.log("openModalPayementeeee333333",this.payedChecked);
    this.comnsomation.code_prd = prd.id;
    this.comnsomation.etat = 'O';
    this.prix_prd = prd.pu;
    this.comnsomation.qte_cons = Number(this.consomationForm.value.qte_cons);
    this.comnsomation.total_cons =
      Number(this.consomationForm.value.qte_cons) * this.prix_prd;
      this.comnsomation.client=this.client;

    return this.consomationService
      .CreateConsomation(this.comnsomation)
      .subscribe(
        (data) => {
          this.Bcons = data;
          console.log("Consommationnn",this.Bcons);
          if (this.Bcons) {
            
            this.MajMvtStock(
              this.comnsomation.code_prd,
              this.prix_prd,
              this.comnsomation.qte_cons,
              this.comnsomation.total_cons
            );
            this.AfficherConsEtat('O');
            this.consomationService.refreshCount('O');
        
        
          console.log("payeeeeee",this.payee);
        
          console.log("total consssss",this.comnsomation.total_cons);
          if (this.payee == 1) {
            this.openModalPayement(
              this.Bcons.id,
              0,
              this.Bcons.total_cons,
              1
            );
            console.log("Consommationnn",this.Bcons.id);
            this.consomationService
              .PayementCons(this.Bcons.id)
              .subscribe(
                (data) => {
                  this.AfficherConsEtat('O');

                  console.log('Paiement effectué');
                },
                (err) => {
                  console.error(err);
                }
              );
          }
        }
        },
        (err) => {
          console.error(err);
        }
      );


  }

  effacer() {
    this.consomationForm.reset();
  }

  public MajMvtStock(idprd: number, pu: number, qte: number, tot: number) {
    this.mvts.code_prd = idprd;
    this.mvts.pu = pu;
    this.mvts.nature = 'VENTE';
    this.mvts.sens = 'D';
    this.mvts.quantite = qte;
    this.mvts.montant = tot;
    this.mvts.qtestock = this.prdSelected.qtestock - qte;
  

    return this.mvtstockService.CreateMvtStock(this.mvts).subscribe(
      (data) => {
        return this.produitService
          .ModifQteProduitbyId(idprd, qte, 'D')
          .subscribe(
            (data) => {
              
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

  
  public AjouterMouvement() {
    console.log("AjouterMouvementeeee");
    this.mvt.nature = "Consomation";
    this.mvt.sens = 'C';
    this.mvt.code_membre=0;
    this.mvt.code_nature=this.comnsomation.id;
    this.mvt.code_partie=0;
    this.mvt.code_membre = this.userId;
    this.mvt.matricule = this.userId.toString();
  
    this.mvt.montant = this.comnsomation.total_cons;
    
    
    return this.mouvementService.CreateMouvement(this.mvt).subscribe(
      (data) => {
       
      },
      (err) => {
        console.error(err);
      }
    );
  }
  

}
