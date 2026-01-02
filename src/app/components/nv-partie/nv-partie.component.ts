import {
  ChangeDetectorRef,
  Component,
  ComponentFactoryResolver,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  Type,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Compteur } from 'src/app/models/compteur';
import { nv_Partie } from 'src/app/models/nv_partie';
import { Table } from 'src/app/models/table';
import { ToasterEvent } from 'src/app/models/toaster-event';
import { CompteurService } from 'src/app/services/compteur.service';
import { ConsomationService } from 'src/app/services/consomation.service';
import { EventService } from 'src/app/services/event.service';
import { PartieService } from 'src/app/services/partie.service';
import { PsService } from 'src/app/services/ps.service';
import { TableService } from 'src/app/services/table.service';
import { AlertComponent } from '../alerte/alerte.component';
import { DialogFactureComponent } from '../dialog-facture/dialog-facture.component';
import { ModalNvpartieComponent } from '../modal-nvpartie/modal-nvpartie.component';

@Component({
  selector: 'app-nv-partie',
  templateUrl: './nv-partie.component.html',
  styleUrls: ['./nv-partie.component.css'],
  providers: [MatDialog],
})
export class NvPartieComponent implements OnInit {
  nv_partieForm = this.fb.group({
    newid: [''],
    type_part: [''],
    code_type: [''],
    etat: ['O'],
    test_comp: [0],
    mnt_paye: ['O'],
    selectetab: [' '],
    selecteps: [' '],
    entrainement: [0],
    codebox: [],
    mntalerte: [0],
    tv_table: [0],
    alerte_mnt:[0],
  });

  @Input() code_type: string;
  nameInParent: string = 'Default Value';

  nv_partie: any;
  nv_compteur: any;
  selectetab = 0;
  selecteps = 0;
  Btable: any;
  Bps: any;
  compteur: Compteur = new Compteur();
  newid: Number;
  table: Table = new Table();
  dispo: Number;
  choixTab: Number = 0;
  choixPs: Number = 0;

  AjoutPartie: number = 0;
  Bpart: any;
  ListepartEtat: any;
  listeconspart: any;
  selectedTable = 0;
  selectedPs = 0;
  Entcheked = 0;
  AlrMntcheked = 0;
  ComptpsCheked = 0;
  psCheked = false;
  billardCheked = false;
  isAllChecked = false;

  listecompt: any;
  listecons: any;
  @Output() parentDataChange = new EventEmitter<string>();
  @Output() newItemEvent = new EventEmitter<string>();
  @ViewChild('alertContainer', { read: ViewContainerRef })
  alertContainer: ViewContainerRef;
  alertList = new Array(0);

  constructor(
    private nvpartieService: PartieService,
    private fb: FormBuilder,
    private tableService: TableService,
    private psService: PsService,
    private compteurService: CompteurService,
    private consomationService: ConsomationService,
    private cdr: ChangeDetectorRef,
    private componentFactoryResolver: ComponentFactoryResolver,
    private eventService: EventService,
    private modalService: NgbModal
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

    this.eventService.observable.subscribe((event) => {
      this.loadNewAlertComponent(event);
    });
  }

  openModalNvPartie(type: string) {
    const modalRef = this.modalService.open(ModalNvpartieComponent);
    modalRef.componentInstance.type = type;
  }

  ngOnInit(): void {
    this.AfficherPartiesEtat('O');
    this.compteurService.listDescompt.next(null);
    this.consomationService.listDesCons.next(null);
    this.cdr.detectChanges();
/* 
    this.compteurService.listDescompt.subscribe((res) => {
      this.listecompt = res;

      if (this.compteurService.listDescompt.value == null) {
      }

      this.cdr.detectChanges();
    });

    this.consomationService.listDesCons.subscribe((res) => {
      this.listecons = res;

      this.cdr.detectChanges();
    }); */
  }

  BillardSelected() {
    this.effacer();
    this.psCheked = false;
    this.billardCheked = true;
    this.cdr.detectChanges();
  }

  PsSelected() {
    this.effacer();
    this.psCheked = true;
    this.billardCheked = false;
    this.cdr.detectChanges();
  }

  createComponent(alertComponent: Type<AlertComponent>) {
    const componentFactory =
      this.componentFactoryResolver.resolveComponentFactory(alertComponent);
    return this.alertContainer.createComponent(componentFactory);
  }

  loadNewAlertComponent(event: ToasterEvent) {
    const component = this.createComponent(AlertComponent);
    (component.instance as AlertComponent).event = event;
    (component.instance as AlertComponent).eventToDelete.subscribe(() => {
      component.destroy();
    });
    component.changeDetectorRef.detectChanges();
    this.alertList[this.alertList.length] = component;
  }

  public AfficherPartiesEtat(etat: string) {
   
    this.nvpartieService.listDesParties.next(null);
    this.compteurService.listDescompt.next(null);
    this.consomationService.listDesCons.next(null);
    this.cdr.detectChanges();

    this.nvpartieService.ListePartieEtat(etat).subscribe(
      (data) => {
        this.ListepartEtat = data;
       
      },
      (err) => {
        console.error(err);
      }
    );
  }

  receiveName(code_type: string) {
    this.code_type = code_type;
  }

  public AjouterNV_Partie() {
    if (this.selectetab || (this.selecteps && this.ComptpsCheked)) {
      this.nv_partieForm.patchValue({
        test_comp: 1,
      });
    } else {
      this.nv_partieForm.patchValue({
        test_comp: 0,
      });
    }
    this.nv_partie = this.nv_partieForm.value;

    return this.nvpartieService.CreatePartie(this.nv_partie).subscribe(
      (data) => {
        this.nv_partie = data;
        this.nv_partieForm.patchValue({
          newid: this.nv_partie.id,
          entrainement: this.Entcheked,
          tv_table:this.Bpart.tv_table,
          alerte_mnt:Number(this.nv_partieForm.value.mntalerte),
          codebox: this.nv_partie.codebox,

        });
        this.nv_partie = this.nv_partieForm.value;

        this.AjouterCompteur();
      },
      (err) => {
        console.error(err);
      }
    );
  }

  EntSelected() {
    this.Entcheked = 1;
  }
  AlrtMntSelected() {
    this.AlrMntcheked = 1;
  }

  ComptPsSelected() {
    this.ComptpsCheked = 1;
  }

  public AjouterCompteur() {
    this.compteur.codepart = this.nv_partie.newid;
    this.compteur.code_tab = this.nv_partie.code_type;
    this.compteur.etat = 'O';
    this.compteur.entrainement = this.Entcheked;
    this.compteur.tv_table=this.Bpart.tv_table;
    this.compteur.alertemontant = Number(this.nv_partieForm.value.mntalerte);
    if (this.AlrMntcheked) {
      this.compteur.alertemontant == 1;
    }
    this.compteur.duree = 0;
    return this.compteurService.CreateCompteur(this.compteur).subscribe(
      (data) => {
        this.nv_compteur = data;

        if (
          this.nv_partie.type_part == 'PlayStation' &&
          this.ComptpsCheked != 1
        ) {
          this.compteurService.ArretComptP(this.nv_compteur.id).subscribe(
            (data) => {
              this.nvpartieService
                .MAjStatPartie(this.nv_compteur.codepart, 0)
                .subscribe(
                  (data) => {
                    this.AfficherPartiesEtat('O');
                    this.AfficherComptPart(this.nv_compteur.codepart);
                    this.AfficherConsPart(this.nv_compteur.codepart);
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
        } else
        this.AfficherPartiesEtat('O');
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

  public ModifierStatutTable() {
    let dispo = 0;
    return this.tableService
      .MAjStatTab(this.nv_partie.code_type, dispo)
      .subscribe(
        (data) => {
          //location.reload();
        },
        (err) => {
          console.error(err);
        }
      );
  }

  LigneSelectTable(t: any) {
    if (t != null) {
      this.choixTab = 1;
      this.nv_partieForm.patchValue({
        type_part: 'Billard',
        code_type: t.toString(),
      });
    }
  }

  LigneSelectPs(t: any) {
    if (t != null) {
      this.choixPs = 1;
      this.nv_partieForm.patchValue({
        type_part: 'PlayStation',
        code_type: t.toString(),
      });
    }
  }

  myValueChange(event: any) {
    this.compteur.codepart = event.value;
  }

  displayAnAlert() {
    this.eventService.displayAlert('My first alert is a success', 'success');
  }

  onSubmit() {
    this.AjouterNV_Partie();
  }

  effacer() {
    //this.nv_partieForm.reset();
    this.choixTab = 0;
    this.choixPs = 0;
    this.Entcheked = 0;
    this.AlrMntcheked = 0;
    this.ComptpsCheked = 0;
    this.selectetab = 0;
    this.selecteps = 0;
    this.psCheked = false;
    this.billardCheked = false;
    this.isAllChecked = false;

    this.cdr.detectChanges();
  }
  refresh() {
    this.ngOnInit();
  }
}
