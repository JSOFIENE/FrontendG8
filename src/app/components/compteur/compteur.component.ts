import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-compteur',
  templateUrl: './compteur.component.html',
  styleUrls: ['./compteur.component.css']
})
export class CompteurComponent implements OnInit {

  constructor() { }

  name = "reactive"
  router:any;
   timeLeft: string = '00';
   timeL: number = 0;
   timeR: number = 0;
   timeRight: string = '00';
   interval : any;
   started :boolean=false;
    
   startTimer() {
     this.nouveauCompteur();
    if (this.started==false){
     this.interval = setInterval(() => {
       if(this.timeL > 0) {
         this.timeL++;
         if (this.timeL<10) {this.timeLeft='0'+this.timeL.toString();} else {this.timeLeft=this.timeL.toString();}
         if (this.timeL==60){
          this.timeR++;
          if (this.timeR<10) {this.timeRight='0'+this.timeR.toString();} else {this.timeRight=this.timeR.toString();}
          this.timeL = 0;
          
         }
         if (this.timeL<10) {this.timeLeft='0'+this.timeL.toString();} else {this.timeLeft=this.timeL.toString();}
       } else {
         this.timeL = 1;
         if (this.timeL<10) {this.timeLeft='0'+this.timeL.toString();} else {this.timeLeft=this.timeL.toString();}
         
       }
     },1000)
     
      this.started=true;
    }
   
   }

   pauseTimer() {
     clearInterval(this.interval);
     this.started=false;
   }

   nouveauCompteur () {
    this.timeL = 0;
    this.timeLeft = '00';
    
    
    this.timeR = 0;
    this.timeRight = '00';
 }

  ngOnInit(): void {
  }

}
