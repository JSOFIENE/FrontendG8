import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Compteur } from 'src/app/models/compteur';
import { CompteurService } from 'src/app/services/compteur.service';
import { PartieService } from 'src/app/services/partie.service';
import { ModalClotureComponent } from '../modal-cloture/modal-cloture.component';
import { ModalConsoComponent } from '../modal-conso/modal-conso.component';
import { ModalPaymentComponent } from '../modal-payment/modal-payment.component';

@Component({
  selector: 'app-liste-compteur',
  templateUrl: './liste-compteur.component.html',
  styleUrls: ['./liste-compteur.component.css'],
})
export class ListeCompteurComponent implements OnInit, OnDestroy {
  Bcompt: any;
  @Input() listecompt: any;
 

  private modalRef: any;

  ListepartEtat: any;
  partie: any;

  constructor(
    private elementRef: ElementRef,
    private compteurService: CompteurService,
    private modalService: NgbModal,
    private cdr: ChangeDetectorRef,
    private nvpartieService: PartieService
  ) {}

  ngOnInit(): void {
    this.compteurService.listDescompt.subscribe((res) => {
      this.listecompt = res;

      if (this.compteurService.listDescompt.value == null) {
      }

      this.cdr.detectChanges();
    });
  }

  openModalPayement(codepart: number, codetype: number, montant: number) {
    localStorage.setItem('codepart cliked', codepart.toString());

    const modalRef = this.modalService.open(ModalPaymentComponent);
    modalRef.componentInstance.codepart = codepart;
    modalRef.componentInstance.type = 'Compteur';
    modalRef.componentInstance.codetype = codetype;
    modalRef.componentInstance.montant = montant;

    modalRef.result.then((result) => {
      if (result) {
        this.AfficherComptPart(codepart);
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

  public AfficherComptPart(codepart: number) {
    this.compteurService.FindCompteurByPartie(codepart).subscribe(
      (data) => {
        this.listecompt = data;
        this.compteurService.listDescompt.next(this.listecompt);
       /*  this.refrechParent(); */
        this.cdr.detectChanges();
      },
      (err) => {
        console.error(err);
      }
    );
  }

  refrechParent() {
    this.AfficherPartiesEtat('O');
  }

  ngOnDestroy(): void {
    localStorage.removeItem('demo');
  }
}
