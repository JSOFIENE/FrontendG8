import { Component, ElementRef ,ViewChild} from '@angular/core';

import { BehaviorSubject } from 'rxjs';
import { sesion } from 'src/app/models/sesion';
import { MouvementService } from 'src/app/services/mouvement.service';
import { SessionService } from 'src/app/services/session.service';
import { StorageService } from 'src/app/services/storage.service';




@Component({
  selector: 'app-cloture',
  templateUrl: './cloture.component.html',
  styleUrls: ['./cloture.component.css']
})


export class ClotureComponent {

  sesOuv: any;
  session: sesion = new sesion();
  TotDebit: number;
    TotCredit:number;
  TotRecette:number;

  _dateses: BehaviorSubject<any> = new BehaviorSubject(null);




  
  constructor(private elementRef: ElementRef,
    private storageService: StorageService,
    private sesService: SessionService,
    private sesMvt: MouvementService,
  ) {


  }


  ngOnInit(): void {

    var s = document.createElement("script");
    s.type = "text/javascript";
    s.src = "../assets/js/main.js";
    this.elementRef.nativeElement.appendChild(s);
  
    this.sesMvt.TotMvtDSes().subscribe((res:any)=>{
      this.TotDebit= res
    });

    this.sesMvt.TotMvtCSes().subscribe((res:any)=>{
      this.TotCredit= res
    });
   
    this.TotRecette=this.TotDebit+this.TotCredit;

  }

  Cloturer (){

    
    this.sesService.FindSesByEtat('O').subscribe(
      (data) => {
        this.sesOuv = data;
            this.sesService.FermerSes(this.sesOuv.id).subscribe({
            next: (sess) => {              
              this.Ouverture()
            },
            error: (err) => {
              console.error(err);
            },
          });
        

       
      },
      (err) => {
        console.error(err);
      }
    );

  }


  Ouverture (){

    
    this.sesService.FindSesByEtat('O').subscribe(
      (data) => {
        this.sesOuv = data;

        if (!this.sesOuv) {
          this.session.ETAT = 'O';
          this.sesService.CreateSes(this.session).subscribe({
            next: (sess) => {
              this.sesOuv = sess;
              
            },
            error: (err) => {
              console.error(err);
            },
          });
        }

        this.storageService._session.next(this.sesOuv);
      },
      (err) => {
        console.error(err);
      }
    );

  }

  
}



