
import { SlicePipe } from '@angular/common';
import { makeBindingParser } from '@angular/compiler';
import { ElementRef } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RouterLink, RouterModule } from '@angular/router';
import { Paramprix } from 'src/app/models/paramprix';
import { paramprixService } from 'src/app/services/paramPrix.service';

import { TableService } from 'src/app/services/table.service';


@Component({
  selector: 'app-liste-param',
  templateUrl: './liste-param.component.html',
  styleUrls: ['./liste-param.component.css']
})
export class ListeParamComponent {
  searchText = ""; 
  BParamprix : any;
  paramp: any;

  paramprixForm = this.fb.group({
    id: [''],
    libelle: ['', Validators.required],
    valeur: ['', Validators.required]
  });

  
  constructor( private paramprixService : paramprixService , private tableService : TableService ,
    private elementRef: ElementRef,private fb: FormBuilder, ) {

     this.paramprixService.ListeParam().subscribe(
       data=>{this.BParamprix=data
             },err=>{  console.error(err)}
            );
                     
   }

   Search(){
     
    if(this.searchText!== ""){
      let searchValue = this.searchText.toLocaleLowerCase();
     
      this.BParamprix = this.BParamprix.filter((p:any) =>{
        return p.id.toString().toLocaleLowerCase().match(searchValue )||
               p.libelle.toLocaleLowerCase().match(searchValue )||
               p.valeur.toString().toLocaleLowerCase().match(searchValue ) 
        ;
               
            });
            
          
          }
          else { 
            this.paramprixService.ListeParam().subscribe(
              data=>{this.BParamprix=data
                    },err=>{  console.error(err)}
                   );
            
          } 
      }


   public SupprimerLigneParam(id: number){
  let message = confirm ("Vous êtes sûre de vouloire supprimer?  "  + id);
  if (message==true) {
      this.paramprixService.DeleteParambyId(id).subscribe(
      data=>{
        this.paramprixService.ListeParam().subscribe(
          data=>{this.BParamprix=data
                },err=>{  console.error(err)}
               );
        /* this.BParamprix.splice(
          this.BParamprix.indexOf(id), 1 ); */
            },
            err=>{  console.error(err)});

          }
   }

  ngOnInit(): void {
    var s = document.createElement("script");
     s.type = "text/javascript";
     s.src = "../assets/js/main.js";
     this.elementRef.nativeElement.appendChild(s);
    
  }

  onSubmit() {
    // TODO: Use EventEmitter with form value
    console.warn(this.paramprixForm.value);
   
  }

  AfficherLigneParam(p:Paramprix) {
    this.paramprixForm.patchValue({
      id:p.id.toString(),
      libelle:p.libelle,
      valeur:p.valeur.toString(),
     
        });
  }

  ModifierLigneParam(){
    this.paramp=this.paramprixForm.value;
    this.paramprixService.CreateParam(this.paramp).subscribe(
      data=>{
        this.paramprixService.ListeParam().subscribe(
          data=>{this.BParamprix=data
                },err=>{  console.error(err)}
               );
           },err=>{  console.error(err)});
    
     }
     
    

   
    
  
     

}
