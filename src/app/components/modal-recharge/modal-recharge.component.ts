import { ChangeDetectorRef, Component, ElementRef, Input } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { mouvement } from 'src/app/models/mouvement';
import { MembreService } from 'src/app/services/membre.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { paramprixService } from 'src/app/services/paramPrix.service';
import { StorageService } from 'src/app/services/storage.service';

@Component({
  selector: 'app-modal-recharge',
  templateUrl: './modal-recharge.component.html',
  styleUrls: ['./modal-recharge.component.css'],
})
export class ModalRechargeComponent {
  @Input() public Membre: any;
  NouveauSolde: number;
  MntMinRecharge: any;
  TauxBonus: any;
  MntRecharge: any;
  MntBonus: any;
  passEntryp: any;
  mvt: mouvement = new mouvement();
  userId: number = 0;
  dateses: any;
  Moyenne: any;
  idParamrix: number;
  constructor(
    private elementRef: ElementRef,
    private modalService: NgbModal,
    public activeModal: NgbActiveModal,
    private membreService: MembreService,
    private mouvementService: MouvementService,
    private cdr: ChangeDetectorRef,
    private storageService: StorageService,
    private paramprixService: paramprixService
  ) {}

  ngOnInit(): void {
    this.Moyenne = null;
    this.TauxBonus = null;
    this.MntBonus = 0;
    this.NouveauSolde = 0;
    this.MntRecharge = 0;

    this.paramprixService.AvoirPrixById(7).subscribe(
      (data) => {
        this.MntMinRecharge = data;

        this.MntRecharge = this.MntMinRecharge;
        this.mouvementService.MoyenneRecharge(this.Membre.id).subscribe(
          (data) => {
            this.Moyenne = data;
            
            if (this.Moyenne < 10) {
              this.paramprixService.AvoirPrixById(9).subscribe(
                (data) => {
                  this.TauxBonus = data;
                  this.MntBonus = this.MntRecharge * this.TauxBonus;
                  this.NouveauSolde = this.Membre.solde + this.MntBonus + this.MntRecharge;
                  
                 },
                (err) => {
                  console.error(err);
                }
              );
            } else if (this.Moyenne >= 10 && this.Moyenne < 25) {
              this.paramprixService.AvoirPrixById(4).subscribe(
                (data) => {
                  this.TauxBonus = data;
                  this.MntBonus = this.MntRecharge * this.TauxBonus;
                  this.NouveauSolde = this.Membre.solde + this.MntBonus + this.MntRecharge;
                 },
                (err) => {
                  console.error(err);
                }
              );
            } else if (this.Moyenne >= 25 && this.Moyenne < 50) {
              this.paramprixService.AvoirPrixById(5).subscribe(
                (data) => {
                  this.TauxBonus = data;
                  this.MntBonus = this.MntRecharge * this.TauxBonus;
                  this.NouveauSolde = this.Membre.solde + this.MntBonus + this.MntRecharge;
                },
                (err) => {
                  console.error(err);
                }
              );
            } else if (this.Moyenne >= 50) {
              this.paramprixService.AvoirPrixById(6).subscribe(
                (data) => {
                  this.TauxBonus = data;
                  this.MntBonus = this.MntRecharge * this.TauxBonus;
                  this.NouveauSolde = this.Membre.solde + this.MntBonus + this.MntRecharge;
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
      },
      (err) => {
        console.error(err);
      }
    );

    let uss = this.storageService.currentUser;
    let ses = this.storageService.currentSession;
    this.userId = uss.id;
    this.dateses = ses.dateses;
  }

  passBack() {
    this.activeModal.close(this.Membre);
  }

  MajNouvSolde() {
    this.cdr.detectChanges();

    if (
      this.MntRecharge != 0 &&
      this.MntRecharge != null &&
      this.MntRecharge >= this.MntMinRecharge
    ) {
      this.MntBonus = this.MntRecharge * this.TauxBonus;

      this.NouveauSolde = this.Membre.solde + this.MntBonus + this.MntRecharge;
    } else {
      this.MntBonus = 0;
      this.NouveauSolde = 0;
    }
  }

  onSubmit() {
    if (this.NouveauSolde > this.Membre.solde) {
      this.mvt.nature = 'Recharge';
      this.mvt.sens = 'C';
      this.mvt.montant = this.MntRecharge;
      this.mvt.code_membre = this.Membre.id;
      this.mvt.solde = this.NouveauSolde;
      this.mvt.matricule = this.userId.toString();
      this.mouvementService.CreateMouvement(this.mvt).subscribe(
        (data) => {
          this.Membre.recharge = this.Membre.recharge + this.MntRecharge;
          this.Membre.solde =
            this.Membre.solde + this.MntRecharge + this.MntBonus;
          this.Membre.bonus = this.Membre.bonus + this.MntBonus;

          this.membreService.AddMembre(this.Membre).subscribe(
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
  }
}
