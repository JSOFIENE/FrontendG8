
import { SlicePipe } from '@angular/common';
import { makeBindingParser } from '@angular/compiler';
import { ElementRef } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RouterLink, RouterModule } from '@angular/router';
import { Produit } from 'src/app/models/produit';
import {ProduitService} from 'src/app/services/produit.service';
import { TableService } from 'src/app/services/table.service';


@Component({
  selector: 'app-liste-produits',
  templateUrl: './liste-produits.component.html',
  styleUrls: ['./liste-produits.component.css']
})
export class ListeProduitsComponent implements OnInit {
  searchText = ""; 
  Bproduit : any;
  prd: any;

  produitForm = this.fb.group({
    id: [''],
    name: ['', Validators.required],
    pu: ['', Validators.required],
    qtestock: ['', Validators.required]
  });

  
  constructor( private produitService : ProduitService , private tableService : TableService ,
    private elementRef: ElementRef,private fb: FormBuilder, ) {

     this.produitService.ListeProduit().subscribe(
       data=>{this.Bproduit=data
             },err=>{  console.error(err)}
            );
                     
   }

   Search(){
     
    if(this.searchText!== ""){
      let searchValue = this.searchText.toLocaleLowerCase();
     
      this.Bproduit = this.Bproduit.filter((p:any) =>{
        return p.id.toString().toLocaleLowerCase().match(searchValue )||
               p.name.toLocaleLowerCase().match(searchValue )||
               p.pu.toString().toLocaleLowerCase().match(searchValue )  ||
               p.qtestock.toString().toLocaleLowerCase().match(searchValue )   
        ;
               
            });
            
          
          }
          else { 
            this.produitService.ListeProduit().subscribe(
              data=>{this.Bproduit=data
                    },err=>{  console.error(err)}
                   );
            
          } 
      }


   public SupprimerLigneProduit(id: number){
  let message = confirm ("Vous êtes sûre de vouloire supprimer?  "  + id);
  if (message==true) {
      this.produitService.DeleteProduitbyId(id).subscribe(
      data=>{
        this.produitService.ListeProduit().subscribe(
          data=>{this.Bproduit=data
                },err=>{  console.error(err)}
               );
        /* this.Bproduit.splice(
          this.Bproduit.indexOf(id), 1 ); */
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
    console.warn(this.produitForm.value);
   
  }

  AfficherLigneProduit(p:Produit) {
    this.produitForm.patchValue({
      id:p.id.toString(),
      name:p.name,
      pu:p.pu.toString(),
      qtestock:p.qtestock.toString(),
        });
  }

  ModifierLigneProduit(){
    this.prd=this.produitForm.value;
    this.produitService.CreateProduit(this.prd).subscribe(
      data=>{
        this.produitService.ListeProduit().subscribe(
          data=>{this.Bproduit=data
                },err=>{  console.error(err)}
               );
           },err=>{  console.error(err)});
    
     }
     
    

   
    
  
     

}
