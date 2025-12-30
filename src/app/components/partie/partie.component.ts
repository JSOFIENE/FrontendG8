import { DatePipe, DATE_PIPE_DEFAULT_TIMEZONE, formatDate } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder } from '@angular/forms';
import { TitleStrategy } from '@angular/router';
import { Partie } from 'src/app/models/partie';
import { Produit } from 'src/app/models/produit';
import { Table } from 'src/app/models/table';
import { PartieService } from 'src/app/services/partie.service';
import { ProduitService } from 'src/app/services/produit.service';
import { TableService } from 'src/app/services/table.service';


@Component({
  selector: 'app-partie',
  templateUrl: './partie.component.html',
  styleUrls: ['./partie.component.css']
})
export class PartieComponent implements OnInit {
  PartieForm = this.fb.group({
    dateP: [''] ,
    typeP: [''] ,
    idtype: [''] ,
    name: [''],
    cons: this.fb.group({
     
    }),
    consomation: this.fb.array([
    ])
  });

  Bproduit : any;
  Btable : any;
  BPS : any;
  nbrcons : number =0;
  mntcons : number =0;
  prd :Produit =new Produit;
  prds:Produit []= [];

  
  table: any;
  partie: Partie=new Partie;

 

  count:number;
  typePartie:String;
  dateP:Date;
  idtype:number;
  //DateJour : Date = new Date();

 

  constructor( private partieService : PartieService, 
    private produitService : ProduitService ,
    private tableService :TableService,
    private fb: FormBuilder ) {

    this.produitService.ListeProduit().subscribe(
      data=>{this.Bproduit=data
            },err=>{  console.error(err)}
           );
    this.tableService.ListeTable().subscribe(
      data=>{this.Btable=data
            },err=>{  console.error(err)}
                 );
                       
   }


   public AjouterProduit(){

    this.prd.name="test";
       this.prd.pu=1;
       this.prd.qtestock=1;
      return this.produitService.CreateProduit(this.prd).subscribe(
         data=>{
            },err=>{  console.error(err)}); 
} 

  ngOnInit(): void {
        
  }

  get consomation() {
    return this.PartieForm.get('consomation') as FormArray;
  }
  addConsomation() {
   
    this.consomation.push(this.fb.control(''));
    this.nbrcons++;
    this.mntcons=this.mntcons   ;
  }

  onSubmit() {
    // TODO: Use EventEmitter with form value
 
  }
  
  

     LigneSelectTable(t:Table){

      
      this.PartieForm.patchValue({
        dateP:  Date.now().toString() ,
        typeP:'Billard',
        idtype:t.id.toString(),
        name:t.name
                  });
        
        this.typePartie='Billard'; 
        this.idtype=t.id;
               
       }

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

    /* if (this.started==false){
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
    } */
    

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

}
