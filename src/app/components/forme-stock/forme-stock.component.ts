
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Consomation } from 'src/app/models/consomation';
import { mvtstock } from 'src/app/models/mvtstock';
import { Produit } from 'src/app/models/produit';
import { ConsomationService } from 'src/app/services/consomation.service';
import { MvtStockService } from 'src/app/services/mvt-stock.service';
import { ProduitService } from 'src/app/services/produit.service';

@Component({
  selector: 'app-forme-stock',
  templateUrl: './forme-stock.component.html',
  styleUrls: ['./forme-stock.component.css']
})
export class FormeStockComponent {
  listecons:any;
  Bcons: any;
  mvts: mvtstock = new mvtstock();
  comnsomation: Consomation = new Consomation();
  Newmvts:any;
  prix_prd: number;
  prdSelected: any;
  selectedPrd = 0;
  Bprd: any;
  consomationForm = this.fbcons.group({
    codepart: [''],
    id_name_prd: ['', Validators.required],
    prix_prd: [''],
    qte_cons: ['1', Validators.required ],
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
   
    
    this.AjoutMvtStock(this.prdSelected);
   

  }

  public AjoutMvtStock(prd: Produit) {

    this.MajMvtStock(
      prd.id,
      prd.pu,
      Number(this.consomationForm.value.qte_cons),
      Number(this.consomationForm.value.qte_cons) * prd.pu
    );
    
   
  }

  effacer() {
    this.consomationForm.reset();
    this.Newmvts=null;
    
  }

  public MajMvtStock(idprd: number, pu: number, qte: number, tot: number) {
    this.mvts.code_prd = idprd;
    this.mvts.pu = pu;
    this.mvts.nature = 'AJOUT';
    this.mvts.sens = 'C';
    this.mvts.quantite = qte;
    this.mvts.montant = tot;
    this.mvts.qtestock = this.prdSelected.qtestock + qte;

    return this.mvtstockService.CreateMvtStock(this.mvts).subscribe(
      (data) => { this.Newmvts=data;
        return this.produitService
          .ModifQteProduitbyId(idprd, qte, 'C')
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
