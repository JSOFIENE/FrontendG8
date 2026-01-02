import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  ViewChild
} from '@angular/core';
import { CompteurService } from 'src/app/services/compteur.service';
import { PartieService } from 'src/app/services/partie.service';

@Component({
  selector: 'app-timer',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.css'],
})
export class TimerComponent implements OnInit, OnDestroy {
  timer: any;
  seconds: number = 0;
  name = 'reactive';
  router: any;
  timeLeft: string = '00';
  timeL: number = 0;
  timeR: number = 0;
  timeRight: string = '00';
  interval: any;
  started: boolean = false;

  @Input() codepart: any;
  Bcompt: any;
  Bpart: any;
  BTotCompt: any;
  BTotPart: any;
  ComptEncours: any;
  @ViewChild('audioPlayer') audioPlayerRef: ElementRef<HTMLAudioElement>;
  alerter: number = 0;
  constructor(
    private cdr: ChangeDetectorRef,
    private compteurService: CompteurService,
    private partiService :PartieService,
  ) {}

  ngOnInit(): void {
    
    this.AfficherTotComptB(this.codepart); 
    this.started == false;
   
    this.startTimer();
  }
  
   public AfficherTotComptB(codepart: number) {
    this.alerter==0;
    return this.compteurService.FindComptOuvPartie(codepart).subscribe(
      (data) => {
        this.Bcompt = data;
        if (this.Bcompt) {
          this.started = true;
          this.AfficherTotPartieB(this.codepart); 
          this.compteurService.AvoirTotComptB(this.Bcompt.id).subscribe(
            (data) => {
              this.BTotCompt = data;
              this.ComptEncours = this.BTotCompt;
              
              console.log("cccommmmpteeeuuur",this.ComptEncours)  ;
              console.log("Totttt",this.Bpart.tot_compteur)  ;
              console.log("cccommmmpteeeuuur + TOT ",this.ComptEncours + this.Bpart.tot_compteur)  ;
               console.log("alerte_mnt",this.Bpart.alerte_mnt)   ;      
                            // if ( this.alerter !=null && this.alerter > 0 &&  this.ComptEncours>=this.alerter){
              //   this.playSound();
              //   this.cdr.detectChanges();
              // }

              if (  this.Bpart.alerte_mnt !=null &&  this.Bpart.alerte_mnt > 0 &&  this.ComptEncours + this.Bpart.tot_compteur>=this.Bpart.alerte_mnt ){
                this.playSound();
               
                  this.cdr.detectChanges();
                }

              this.cdr.detectChanges();
            },
            (err) => {
              console.error(err);
            }
          );
        } else if (!this.Bcompt) {
          
          this.ngOnDestroy();
        }
      },
      (err) => {
        console.error(err);
      }
    );
  }
 

  public AfficherTotPartieB(codepart: number) {
    this.alerter==0;
    return this.partiService.FindPartieById(codepart).subscribe(
      (data) => {
        this.Bpart = data;
             },
      (err) => {
        console.error(err);
      }
    );
  }




  startTimer() {
    

    if (this.started == false) {
      this.interval = setInterval(() => {
        
        this.AfficherTotComptB(this.codepart);
      }, 1000);
    }
  }

  playSound() {
    const audioPlayer = this.audioPlayerRef.nativeElement;
    audioPlayer.play();
    
  }

  showConfirmationMessage() {
    const isContinue = confirm('Voulez-vous continuer la partie ?');
    if (isContinue) {
     
    } else {
     
    }
  }

  pauseTimer() {
    clearInterval(this.interval);
    this.started = false;
  }

  nouveauCompteur() {
    this.timeL = 0;
    this.timeLeft = '00';

    this.timeR = 0;
    this.timeRight = '00';
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }
}
