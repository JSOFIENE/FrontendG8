import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { mouvement } from 'src/app/models/mouvement';
import { Partie } from 'src/app/models/partie';
import { MembreService } from 'src/app/services/membre.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { MvtCaisseService } from 'src/app/services/mvt-caisse.service';
import { PartieService } from 'src/app/services/partie.service';

@Component({
  selector: 'app-modal-cloture',
  templateUrl: './modal-cloture.component.html',
  styleUrls: ['./modal-cloture.component.css'],
})
export class ModalClotureComponent {
  selectedMemb = 0;
  clotureForm = this.fbclo.group({
    codepart: [''],
    id_name_memb: [''],
    solde: [''],
    montant: [''],
    groupeMontant: [''],
    membres: this.fbclo.array([]),
  });

  @Input() public codepart: any;
  partie: Partie = new Partie();
  Bpart: any;
  Bmemb: any;
  membSelected: any;
  idMembre: number;
  soldeMembre: number;
  mvt: mouvement
  Totchecked = true;
  Comptchecked = false;
  Conschecked = false;
  Totpayement: number;
  ModePay = false;
  selectedMontant: string;
  RadioTotal: string;
  RadioCompt: string;
  RadioCons: string;
  selectedModpay: string;
  memberCheked: boolean = false;
  especeCheked: boolean = false;
  MntComptCheked: boolean = false;
  MntConsCheked: boolean = false;
  
  ModePayement = 'Aucun';
  @Input() value: string;
  @Output() valueChosen: EventEmitter<any> = new EventEmitter();

  constructor(
    public activeModal: NgbActiveModal,
    private modalService: NgbModal,

    private fbclo: FormBuilder,
    private partieService: PartieService,
    private membreService: MembreService,
    private cdr: ChangeDetectorRef,
    private mouvementService: MouvementService,
    private mvtCaisseService: MvtCaisseService
  ) {
    this.mvt = new mouvement();
    this.RadioTotal = 'Total';
    this.RadioCompt = 'Compteur';
    this.RadioCons = 'Consomation';
  }

  ngOnInit(): void {
    this.partieService.FindPartieById(this.codepart).subscribe(
      (data) => {
        this.Bpart = data;
      
        this.Totpayement = this.Bpart.tot_compteur + this.Bpart.tot_conso;
      },
      (err) => {
        console.error(err);
      }
    );

    this.membreService.ListeMembre().subscribe(
      (data) => {
        this.Bmemb = data;
      },
      (err) => {
        console.error(err);
      }
    );
  }

  choose(value: string) {
   
    this.valueChosen.emit(value);
  }

  radioSelected(value: any) {
  
    this.Totpayement = value;
  }
  MajTotCompt() {
    this.especeCheked = true;
    this.memberCheked = false;
  
    this.cdr.detectChanges();
  }

  mbrCardSelected() {
    this.memberCheked = true;
    this.especeCheked = false;
    this.cdr.detectChanges();
  }


  EspeceSelected() {
    this.memberCheked = false;
    this.selectedMemb = 0;
    this.especeCheked = true;
  }


  onSubmit() {
    

    this.AjouterMouvement();

   
  }

  get membres() {
    return this.clotureForm.get('membres') as FormArray;
  }
  addMembre() {
    this.membres.push(this.fbclo.control(''));
  }

  public ChoixMembre(idmemb: number) {
   
    return this.membreService.FindMembreById(idmemb).subscribe(
      (data) => {
        this.membSelected = data;
        this.soldeMembre = this.membSelected.solde;
        this.idMembre = this.membSelected.id;
       

        this.clotureForm.patchValue({
          montant: this.Bpart.tot_partie.toString(),
        });
       
      },
      (err) => {
        console.error(err);
      }
    );
  }

  public AjouterMouvement() {
    this.mvt.nature = this.Bpart.type_part;
    this.mvt.code_nature = this.Bpart.code_type;
    this.mvt.sens = 'C';
    this.mvt.code_partie = this.codepart;
    if (this.especeCheked) {
      this.mvt.code_membre = 0;
      this.mvt.solde = 0;
    } else {
      this.mvt.code_membre = this.idMembre;
      
      this.mvt.solde = Number(this.soldeMembre) - Number(this.Totpayement);
     
      this.membSelected.solde = Number(this.mvt.solde);
    }

  
    this.mvt.montant = Number(this.Totpayement);
    
 
    
    return this.mouvementService.CreateMouvement(this.mvt).subscribe(
      (data) => {
       
        
        if ((data.montant == this.Bpart.tot_partie)) {
       
          this.partieService.MAjEtatPartie(this.codepart, 'C').subscribe(
            (data) => {},
            (err) => {
              console.error(err);
            }
          );
        }

      
        if (this.memberCheked) {
        
          this.membreService.AddMembre(this.membSelected).subscribe(
            (data) => {},
            (err) => {
              console.error(err);
            }
          );
        }
        this.passBack();
      },
      (err) => {
        console.error(err);
      }
    );
  }

  passBack() {
    this.activeModal.close();
  }


}
