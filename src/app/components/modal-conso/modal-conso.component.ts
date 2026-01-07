import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Consomation } from 'src/app/models/consomation';
import { mvtstock } from 'src/app/models/mvtstock';
import { nv_Partie } from 'src/app/models/nv_partie';
import { Produit } from 'src/app/models/produit';
import { ConsomationService } from 'src/app/services/consomation.service';
import { MvtStockService } from 'src/app/services/mvt-stock.service';
import { PartieService } from 'src/app/services/partie.service';
import { ProduitService } from 'src/app/services/produit.service';
import { PsService } from 'src/app/services/ps.service';
import { TableService } from 'src/app/services/table.service';
import { ModalPaymentComponent } from '../modal-payment/modal-payment.component';

@Component({
  selector: 'app-modal-conso',
  templateUrl: './modal-conso.component.html',
  styleUrls: ['./modal-conso.component.css'],
})
export class ModalConsoComponent {
  @Input() public codepart: any;
  @Input() public libelle_tab: any;
  @Output() passEntry: EventEmitter<any> = new EventEmitter();
  selectedPrd :any;
  Bprd: any;
  prdSelected: any;
  Bcons: any;
  list: any[] = [];
  comnsomation: Consomation = new Consomation();
  consomationForm = this.fbcons.group({
    codepart: [''],
    id_name_prd: ['', Validators.required],
    prix_prd: [''],
    qte_cons: ['1', Validators.required],
    etat: ['O'],
    client: [''],
  });
  prix_prd: number;
  qtestock_prd: number;
  mvts: mvtstock = new mvtstock();
  prd: Produit = new Produit();
  partieselected: any;
  ListepartEtat:any;
  listecons:any;
  payedChecked: boolean = false;

  payee:number=0;
  client:string;
  constructor(
    public activeModal: NgbActiveModal,
    private produitService: ProduitService,
    private fbcons: FormBuilder,
    private consomationService: ConsomationService,
    private mvtstockService: MvtStockService,
    private partieService: PartieService,
    private tableService: TableService,
    private psService: PsService,
    private nvpartieService: PartieService,
    private cdr: ChangeDetectorRef,
    private modalService: NgbModal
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
   
  }

  passBack() {
    this.activeModal.close(this.prdSelected);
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

  onSubmit() {
    console.log("payedChecked2222",this.payedChecked);
    if (this.payedChecked){
      this.payee=1;
      }
    this.AjoutConsomation(this.prdSelected);
    this.effacer();
    this.passBack();
  }

  public AjoutConsomation(prd: Produit) {
    this.comnsomation.codepart = this.codepart;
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
          if (this.Bcons) {
            this.MajConsPartie(this.comnsomation.codepart);

            this.MajMvtStock(
              this.comnsomation.code_prd,
              this.prix_prd,
              this.comnsomation.qte_cons,
              this.comnsomation.total_cons
            );
            console.log("payeee22222",this.payee);
            console.log("total conss22222",this.comnsomation.total_cons);
            if (this.payee==1) {

              this.openModalPayement(
                this.Bcons.id,
                this.Bcons.code_part,
                this.Bcons.total_cons,
                1
              );
            
              this.consomationService.PayementCons(this.Bcons.id).subscribe(
                  (data) => {
                    console.log("code partie22222",this.comnsomation.codepart);
                    return this.partieService.MAjTotConsPartie(this.comnsomation.codepart).subscribe(
                      (data) => {
                       
                        this.AfficherConsPart(this.comnsomation.codepart);
                        this.AfficherPartiesEtat('O');
                      },
                      (err) => {
                        console.error(err);
                      }
                    );
                    console.log('Paiement2222 effectué');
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
  
    return modalRef.result; // ✅ TRÈS IMPORTANT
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
              this.passBack();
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
  public MajConsPartie(id: number) {
    return this.partieService.AjoutConsPartie(id).subscribe(
      (data) => {
        this.AfficherPartiesEtat('O');
        this.AfficherConsPart(id);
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

  public AfficherConsPart(codepart: number) {
  
    this.consomationService.FindConsomationByPartie(codepart).subscribe(
      (data) => {this.listecons=data
        this.consomationService.listDesCons.next(this.listecons);
        this.cdr.detectChanges();
      },
      (err) => {
        console.error(err);
      }
    );
  
  }
}
