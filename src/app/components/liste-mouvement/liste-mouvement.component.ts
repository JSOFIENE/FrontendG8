import { DatePipe } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
} from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import {
  NgbCalendar,
  NgbDatepickerModule,
  NgbDateStruct,
} from '@ng-bootstrap/ng-bootstrap';
import { mouvement } from 'src/app/models/mouvement';
import { MembreService } from 'src/app/services/membre.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { StorageService } from 'src/app/services/storage.service';

@Component({
  selector: 'app-liste-mouvement',
  templateUrl: './liste-mouvement.component.html',
  styleUrls: ['./liste-mouvement.component.css'],
  providers: [DatePipe],
})
export class ListeMouvementComponent {
  formatdate: 'dd/MM/yyyy';
  model1: NgbDateStruct;
  model2: NgbDateStruct;
  datedeb: any;
  datefin: any;
  Bmvt: any;
  searchText = '';
  searchText2 = '';
  Bmemb: any;

  membSelected: any;
  codemembSelected: any;
  idMembre: any;
  idMemb: any;
  mvtForm = this.fb.group({
    date_mvt: [''],
    nature_mvt: [''],
    sens: [''],
    montant: [''],
    idM: [''],
    dateD: [''],
    dateF: [''],
  });
  nomMembre: string;
  selectedMemb = 0;
  dateses:any;
  orderby:string;

  constructor(
    private mvtService: MouvementService,
    private membreService: MembreService,
    private datePipe: DatePipe,
    private elementRef: ElementRef,
    private fb: FormBuilder,
    private membreSevice: MembreService,
    private cdr: ChangeDetectorRef,
    private storageService: StorageService,
  ) {}


  sortBy(property: string, order:string) {


 
    
    this.Bmvt.sort((a: { [x: string]: number; }, b: { [x: string]: number; }) => {
      if (order == 'asc') {
        this.orderby='desc';

        return a[property] > b[property] ? 1 : -1;
      } else { this.orderby='asc';

        return a[property] < b[property] ? 1 : -1;
      }
    });
  }
  ngOnInit(): void {

    let ses = this.storageService.currentSession;
    this.dateses = ses.dateses;
    this.orderby='desc';
   
   

    this.idMembre=null;
    this.mvtService.ListeMvtPeriode(this.dateses,this.dateses).subscribe(
      (data) => {
        this.Bmvt = data;
        this.sortBy('date_oper','desc');
      },
      (err) => {
        console.error(err);
      }
    );

    this.membreService.ListeMembre().subscribe(
      (data) => {
        this.Bmemb = data;
      
        this.cdr.detectChanges();
      },
      (err) => {
        console.error(err);
      }
    );
  }
  refresh() {

    this.datedeb = this.datePipe.transform(
      this.mvtForm.get('dateD')?.value,
      'dd-MM-yyyy'
    );
    this.datefin = this.datePipe.transform(
      this.mvtForm.get('dateF')?.value,
      'dd-MM-yyyy'
    );

    if (this.idMembre) {
      if (this.datedeb && this.datefin) {
        this.mvtService
          .ListeMvtMembPeriode(this.idMembre, this.datedeb, this.datefin)
          .subscribe(
            (data) => {
              this.Bmvt = data;
            },
            (err) => {
              console.error(err);
            }
          );
      } else {
        this.mvtService.ListeMvtMemb(this.idMembre).subscribe(
          (data) => {
            this.Bmvt = data;
          },
          (err) => {
            console.error(err);
          }
        );
      }
    } else
      this.mvtService.ListeMvtPeriode(this.datedeb, this.datefin).subscribe(
        (data) => {
          this.Bmvt = data;
        },
        (err) => {
          console.error(err);
        }
      );
    this.idMembre = null;
  }
  AfficherDetail(id?: string, dateDeb?: string, dateFin?: string) {}

  /*    refresh(){
     var day=this.model1.day.toString();
     if (day.length==1){day='0'+day}
     var month= this.model1.month.toString();
     if (month.length==1){month='0'+month}
     this.datedeb=day +"-" + month+"-"+ this.model1.year.toString();
      
     var day2=this.model1.day.toString();
     if (day2.length==1){day2='0'+day2}
     var month2= this.model2.month.toString();
     if (month2.length==1){month2='0'+month2}
     this.datefin=day2 +"-" + month2+"-"+ this.model2.year.toString();

      
      this.mvtService.ListeMvtPeriode(this.datedeb,this.datefin).subscribe(
        data=>{this.Bmvt=data
             
              },err=>{  console.error(err)}
             );
      
    
    } */

  Search() {
    if (this.searchText !== '') {
      let searchValue = this.searchText.toLocaleLowerCase();

      this.Bmvt = this.Bmvt.filter((p: any) => {
        return (
          p.nature.toLocaleLowerCase().match(searchValue) ||
          p.code_membre.toLocaleLowerCase().match(searchValue) ||
          p.date_oper.toString().toLocaleLowerCase().match(searchValue) ||
          p.montant.toString().toLocaleLowerCase().match(searchValue)
        );
      });
    } else {
      this.mvtService.ListeMvt().subscribe(
        (data) => {
          this.Bmvt = data;
        },
        (err) => {
          console.error(err);
        }
      );
    }
  }

  onOptionsSelected() {
    this.idMemb = this.mvtForm.get('idM')?.value;

    if (this.idMemb != null && this.idMemb != '') {
      this.selectedMemb = 1;
      this.membreSevice.FindMembreById(this.idMemb).subscribe(
        (data) => {
          this.membSelected = data;
          

          this.idMembre = this.membSelected.id;

          this.nomMembre = this.membSelected.nom;
          this.refresh();
          this.cdr.detectChanges();
        },
        (err) => {
          console.error(err);
        }
      );
    } else {
      this.selectedMemb = 0;
      this.membSelected = 0;
      this.idMembre=null;
      this.ngOnInit();
    }
  }
}
