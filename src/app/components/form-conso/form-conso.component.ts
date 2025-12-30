import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Consomation } from 'src/app/models/consomation';
import { mvtstock } from 'src/app/models/mvtstock';
import { Produit } from 'src/app/models/produit';
import { ConsomationService } from 'src/app/services/consomation.service';
import { MvtStockService } from 'src/app/services/mvt-stock.service';
import { ProduitService } from 'src/app/services/produit.service';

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
  Bprd: any;
  consomationForm = this.fbcons.group({
    codepart: [''],
    id_name_prd: ['', Validators.required],
    prix_prd: [''],
    qte_cons: ['1', Validators.required],
    etat: ['O'],
  });

  constructor(
    
    private produitService: ProduitService,
    private fbcons: FormBuilder,
    private consomationService: ConsomationService,
    private mvtstockService: MvtStockService,
    private cdr: ChangeDetectorRef,
 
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
   
    
    this.AjoutConsomation(this.prdSelected);
   
    this.effacer();
  }

  public AjoutConsomation(prd: Produit) {
    
    this.comnsomation.code_prd = prd.id;
    this.comnsomation.etat = 'O';
    this.prix_prd = prd.pu;
    this.comnsomation.qte_cons = Number(this.consomationForm.value.qte_cons);
    this.comnsomation.total_cons =
      Number(this.consomationForm.value.qte_cons) * this.prix_prd;

    return this.consomationService
      .CreateConsomation(this.comnsomation)
      .subscribe(
        (data) => {
          this.Bcons = data;
          if (this.Bcons) {
            
            this.MajMvtStock(
              this.comnsomation.code_prd,
              this.prix_prd,
              this.comnsomation.qte_cons,
              this.comnsomation.total_cons
            );
            this.AfficherConsEtat('O');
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

}
