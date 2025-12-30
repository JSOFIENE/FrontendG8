import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProduitService } from 'src/app/services/produit.service';

@Component({
  selector: 'app-modal-produit',
  templateUrl: './modal-produit.component.html',
  styleUrls: ['./modal-produit.component.css']
})
export class ModalProduitComponent implements OnInit {

  produitForm = this.fb.group({
    name: ['', Validators.required],
    pu: ['', Validators.required],
    qtestock: ['', Validators.required]
  });

  prd:any;
  constructor(private produitService : ProduitService, private route: ActivatedRoute ,private fb: FormBuilder) { }

  
  public AjouterProduit(){
   
    /*    this.prd.id=this.id;      
       this.prd.name=this.name;
       this.prd.pu=this.pu;
       this.prd.qtestock=this.qtestock; */
      this.prd=this.produitForm.value;
        return this.produitService.CreateProduit(this.prd).subscribe(
          
         data=>{
          
              },err=>{  console.error(err)});
     } 
  
  
  
  
    ngOnInit(): void {
      let id = this.route.snapshot.paramMap.get('id');
    }
  
    onSubmit() {
      // TODO: Use EventEmitter with form value
      console.warn(this.produitForm.value);
    }
  
    effacer(){
      this.produitForm.reset();
      
    }

}
